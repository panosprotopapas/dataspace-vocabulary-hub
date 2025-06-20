ARG PHP_VERSION
FROM php:${PHP_VERSION}-cli

COPY --from=composer:latest /usr/bin/composer /usr/local/bin/composer
ENV COMPOSER_HOME /usr/local/bin

RUN apt-get update && apt-get install -y \
        libfreetype-dev \
        libjpeg62-turbo-dev \
        libpng-dev \
        libzip-dev \
        zlib1g-dev \
        libcurl4-gnutls-dev \
    && docker-php-ext-install -j$(nproc) gd zip mysqli curl fileinfo zip

WORKDIR /usr/src