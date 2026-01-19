# PROTOTYPE FRAMEWORK
# Also upgrade dependencies in composer.json and composer.lock file, until we have an implementation of https://github.com/AmpersandTarski/Ampersand/issues/1093
ARG AMPERSAND_VERSION=2.0.0-alpha.3
FROM ampersandtarski/prototype-framework:${AMPERSAND_VERSION} AS prototype-framework

COPY model/ /app/
WORKDIR /app

RUN mkdir -p /build/generics

RUN ampersand proto STH.adl \
    --no-frontend \
    --proto-dir /build \
    --crud-defaults cRud \
    --verbose

FROM node:lts AS frontend-v3-builder

WORKDIR /app

COPY frontend/package.json frontend/package-lock.json /app/

RUN npm install

COPY ./frontend/ /app/

ARG STH_FRONTEND_CONFIG=default
RUN npx ng build --configuration="$STH_FRONTEND_CONFIG"

# Move files of default locale to root of dist folder (not in subfolder)
# This requires that the baseHref of the locale is set to '/'
ARG DEFAULT_LOCALE=
# RUN if [ -z $DEFAULT_LOCALE ] ; then echo ${DEFAULT_LOCALE} ; else exit 1 ; fi
RUN if [ -z $DEFAULT_LOCALE ] ; then echo "No default locale set" ; else cd /app/dist/sth-frontend/browser \
  && mv ${DEFAULT_LOCALE}/* . && rmdir ${DEFAULT_LOCALE}/ ; fi

# BACKEND BUILDER AND RUNTIME ENVIRONMENT
FROM php:8.3-apache-bullseye

# Install core libraries, needed for php extensions below
RUN apt update \
 && apt install -y \
  # libzip and zlin needed for php-ext zip below
  libzip-dev \
  zlib1g-dev \
  # lubcurl needed for php-ext curl below
  libcurl4-gnutls-dev \
  # libpng needed for php-ext gd below
  libpng-dev

# Install composer (php's package manager)
RUN php  -r "copy('https://getcomposer.org/installer', 'composer-setup.php');" \
 && php composer-setup.php --install-dir=/usr/local/bin --filename=composer \
 && php -r "unlink('composer-setup.php');" \
 && rm -rf /var/lib/apt/lists/*
ENV COMPOSER_HOME=/usr/local/bin/

# Install additional php and apache extensions (see composer.json file)
RUN docker-php-ext-install mysqli pdo pdo_mysql curl gd fileinfo zip \
 && a2enmod rewrite

WORKDIR /var/www

# Install external backend libraries
COPY backend/composer.json backend/composer.lock /var/www/
RUN composer --version \
 && composer check-platform-reqs
RUN composer install --prefer-dist --no-dev --profile --optimize-autoloader

# Copy proto framework + generated backend files
RUN cp -R /var/www/lib/ampersandtarski/prototype/bootstrap /var/www/bootstrap
RUN cp -R /var/www/lib/ampersandtarski/prototype/config /var/www/
RUN cp -R /var/www/lib/ampersandtarski/prototype/public/api /var/www/html/api
COPY --from=prototype-framework /build              /var/www

# Copy output from frontend-v3-builder
COPY --from=frontend-v3-builder /app/dist/sth-frontend/browser /var/www/html
COPY frontend/apache-conf/.htaccess /var/www/html

# Copy Semantic Treehouse specific code
COPY backend/src/ /var/www/src/
COPY backend/bin/ /var/www/bin/

# Copy config files. This is a temp solution. Will be properly implmented with new version of prototype framework
COPY backend/config/project.yaml \
               backend/config/customizations.yaml \
backend/config/bundles.php \
     backend/config/services.yaml \
backend/config/logging.php \
     /var/www/config/
COPY backend/config/packages/ /var/www/config/packages/

RUN mkdir -p /var/www/data \
 && mkdir -p /var/www/log \
 && mkdir -p /var/www/var \
 && chown -R www-data:www-data /var/www/log /var/www/data /var/www/var

 # Copy the custom populations.json file
 COPY user_db_initialisation/populations.json /var/www/generics/populations.json
 