# Ampersand model

This folder structure contains the Ampersand files that form the data model and views of this application.

## About Ampersand

Ampersand, [Ampersand Docs](https://ampersandtarski.github.io/) & [Source code Repo](https://github.com/AmpersandTarski/Ampersand), is a model-drive application development framework. We use it to generate the database, data access layer, APIs. Also the basis of the front-end is even generated, through the [Ampersand Prototype Extension](https://github.com/AmpersandTarski/prototype). This can best be seen in the Dockerfile that starts with this step. Understanding STH involves understanding Ampersand, because it provides the basis for the application and the rest is extensions and overrides.

The .adl files typically contain the persistent data model, while the .ifc files contain the view definitions.
Typically changed .ifc files don't change the database, but .adl file changes do change the database (structure).
Beware that some .adl files also contain views, this is not a hard distinction.

## Adding or changing views (.ifc files)

`.ifc` files generate views and APIs, through the functionality of the prototype framework. Sometimes these generated views need to be overwritten and these overwrites are in the `frontend` folder, containing the same names as the generated views. The customized ones are copied over the generated ones. Typically changing the .ifc and the views does not require a change to the database structure.

## Changing .adl files: adding data to the data model

When expanding the data model, typically a .adl file is created or an existing one expanded. When creating a new file make sure to include it in the Entrypoint .adl file at `./STH.adl`, which is the root imported adl file.

Existing database populations need to be informed on how to handle this new data as well, often columns or tables are added. This happens through Flyway migration scripts. So if you've added adl code that adds a column to a table you'll need to create a migration file.

To get a template for the SQL code you can put in the .sql file, execute the following procedure.

 1. From the folder where you will run the command, please create a `.proto/generics/` folder first. Otherwise the next command might fail for permissions of creating the folder.
 1. Run the Ampersand compiler locally with the following cmd: `ampersand proto --no-frontend model/STH.adl`. This will create a `database.sql` file in the generics folder. That file contains all database table construct queries, including those of the new tables.
    2. Alternatively, you can run the service `ampersand-backend` from Docker Compose: `docker compose up ampersand-backend`. This will put the prototype folders in the `build` folder on the project root.
 1. Find the new construct queries, and copy those in a new .sql file inside the `migrations/flyway/sql` folder. Start the filename with `VXXX__Description_of_script.sql`. Use next available sequence number for XXX.
 1. For altering existing tables (adding columns): add sql statements to the migration script. You can use the `database.sql` file to see the name + type of the columns. See previous migration scripts for an example of a `ALTER TABLE` statement. Don't forget the `CREATE INDEX` statements.
 1. To test the migration script locally, run: `docker compose run flyway migrate`
 1. Also, you'll probably need to call the api call in the front-end to update the checksum. This is available through `GET /api/v1/admin/installer/checksum/update`.

## Ampersand version determination

The version of ampersand that these files adhere to can be derived from the Dockerfile of the application. That references a ampersand-prototype docker image version and that image has an ampersand executable inside. E.g. `ampersandtarski/prototype-framework:v1.16.0` build image contains Ampersand  executable v4.7.0.
A copy of the ampersand executable can be gotten through these commands, replace `v1.16.0` with version in current Dockerfile:

```
tmp_container_1=$(docker create ampersandtarski/prototype-framework:v1.16.0)
docker cp $tmp_container_1:/usr/local/bin/ampersand .
docker rm -v $tmp_container_1
chmod +x ./ampersand
./ampersand --version
```
