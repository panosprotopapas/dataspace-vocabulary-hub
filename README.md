# Semantic Treehouse (STH)

## About
Semantic Treehouse is the community platform that supports the management of semantic data models. What makes Semantic Treehouse unique is that it combines the publication, maintenance and governance for your data models in one place. Semantic Treehouse is based on more than 10 years of experience with developing, maintaining and sharing data standards. The platform can be branded and styled to your corporate identity for a recognizable user experience.

More information is published on our website: https://www.semantic-treehouse.nl

## Codebase
The codebase for Semantic Treehouse is structured as follows:
1. We use the [Ampersand compiler](https://github.com/AmpersandTarski/Ampersand) and [prototype framework](https://github.com/AmpersandTarski/prototype) to model and generate large part of the STH application. All Ampersand model files are located in the directory `model`. The conceptual model (concepts and relations) and rules are defined in ADL files with extension `.adl`. All interfaces (and most of the views) are defined in ADL files with extension `.ifc`
2. The STH specific backend code (in PHP) is located in the directory `backend`. This code reuses the prototype framework and other libraries as stated in the [composer](./backend/composer.json) file.
3. The STH frontend is an Angular application and located in the directory `frontend`. It is built with NodeJS. The directory includes a set of templates that are taking as input to the Ampersand compiler to generate a set of Angular components. Environment-specific customizations and assets are located in the subdirectory `src/environments`.
4. Migration scripts are located in the directory `migrations`. This includes database migrations that are executed automatically by [Flyway](https://flywaydb.org/). See the specific [README](./migrations/flyway/README.md) for more information.

## Building the application
This repo contains the specification to build Semantic Treehouse as a containerized application using Docker.

First configure the development environment variables by adding a `.env` file in the root folder. Copy and adapt [.env.example](./.env.example).  The variable `STH_FRONTEND_CONFIG` determines the customizations that are applicable; e.g. our customer specific environments for `setu`, `ketenstandaard` or the neutral `sth` look and feel. The build argument can also be specified in the docker-compose.yml file.

To install the application, run the `scripts/install` script (you may have to `chmod +x` it first). If you're installing the application on Windows, you can copy the lines from the install script and run them manually.

## Running the application
Running the application can be done by using the [Helm chart (preferred)](./deployment/helm-charts/semantic-treehouse), or locally by using Docker Compose.

Semantic Treehouse has dependencies towards other services:

* MariaDB database (to store all data)
* WebVOWL (to visualize ontologies)
* Validator (to validate XML messages)
* Flyway (for automatic database migrations to newer versions)
* Local / remote storage

Most of these services are also available to build/run locally (see services in [docker-compose.yml](./docker-compose.yml)), others are externally available and endpoint are configured using environment variables (see `sth` service in [docker-compose.yml](./docker-compose.yml)).

* To run the _production_ build of the application, run: 
  ```sh
  docker compose up
  ```
  The application is now available on [localhost](http://localhost) with the default port 80.

* To run the _development_ build of the application, run:
  ```sh
  docker compose --profile dev up
  ```
  The application is now available on [localhost:4200](http://localhost:4200). This points to an Angular development server, which proxies api queries to a separately running backend. If needed, the backend is accessible on [localhost:8080](http://localhost:8080).
  > The development build has hot reloading enabled for both frontend and backend files, meaning that if you change any source code (except for some configuration files), the changes will be automatically applied to the application without the need to rebuild.


## Run Flyway to update your local database
To update your local database run the following command:
> `docker compose run flyway migrate`

For more information read the specific [README](./migrations/flyway/README.md)

## Configure deployment-specific settings
| ENV VARIABLE | Config setting | Description | Type | Default (if any) |
| ------------ | -------------- | ----------- | ---- | ---------------- |
| AMPERSAND_LOG_CONFIG | | Specifies which loggin configuration to use | string | logging.yaml |
| AMPERSAND_DEBUG_MODE | global.debugMode | Specifies if detailed log information is shared with user. Do not use this in production environment | bool | true |
| AMPERSAND_PRODUCTION_MODE | global.productionEnv | Specifies if application is in production mode. Initialization and administrative features are disabled | bool | true (set in project.yaml) |
| AMPERSAND_DBHOST | mysql.dbHost | Specifies database host endpoint | string | localhost |
| AMPERSAND_DBNAME | mysql.dbName | Specifies database scheme name | string | (set in customization.yaml) |
| AMPERSAND_DBUSER | mysql.dbUser | Specifies database user | string | |
| AMPERSAND_DBPASS | mysql.dbPass | Specifies databass password | string | |
| AMPERSAND_SERVER_URL | global.serverURL | Specifies (primairy) endpoint of the server | string | |
| STH_VALIDATOR_ENDPOINT | EValidator.validatorServiceEndpoint | Sets the endpoint (URL) of the evalidator to use | string | https://evalidator.nl/api/xml/validate |
| STH_SECRET_HASHKEY | N/A | Secret key to be used with hash function (e.g. in hmac_hash function) | string | If not specified a random key will be generated for the session |
| STH_JSCHEMA_PREPROCESSOR_ENDPOINT | N/A | Sets the endpoint (URL) of the json schema preprocessor without operations | string | no default |

## Local file storage
The Semantic Treehouse application requires persistent file storage for files uploaded by users of the application.

For local development a Docker volume is sufficient. This is configured by default in the [docker-compose.yml](./docker-compose.yml) file. To test the Google cloud storage API locally see instructions below.

## CI/CD
For this repo we've enabled Gitlab CI/CD functionality, for checking, building, deploying, etc. CI/CD related info is found in the [CI/CD subfolder](./.gitlab/cicd/).
