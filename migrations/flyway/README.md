# Flyway configuration
Flyway is a tool for running automatic database migrations

See: https://flywaydb.org/

## Migrate a database to the latest version
Use the flyway `migrate` command to upgrade the database schema to the required version. You can specify the `-target` version up to which Flyway should consider migrations. This defaults to 'latest' (i.e. highest version number). Other special value that can be used is 'current' version of the schema (i.e. no migration)

## Chart mentions version
- Flyway version in the Chart deployment template. This would be necessary when a new SQL migration applies, then the Flyway command with the version should be updated. It is located in the deployment initcontainer resource description template.

**Docker Compose** also mentions version.
> `docker-compose run flyway migrate -target=002`

**Kubernetes**

For kubernetes we specified an init container that runs before the semantic-treehouse container is started. The init container always checks if the database schema is at the required version and runs the migration scripts if needed. More information in the [chart](../../deployment/helm-charts/semantic-treehouse/).

## Initalize a database scheme that is not yet managed by Flyway
When you have a databse that's initialized by the ampersand installer of the STH backend, we need to let Flyway know that we already have initialized the database up to a certain point. Flyway calls this to baseline a schema. You can do so with the `baseline` command. Specify the `-baselineVersion` to specify at which version the database schema currently is

**Docker Compose**
> `docker-compose run flyway baseline -baselineVersion="0"`

**Kubernetes**

We've added flyway command line options `-baselineOnMigrate=true` and `-baselineVersion=<version>` for the `flyway migrate` command in the deployment's initContainer configuration. This will automatically baseline a database scheme when this is not yet the case. No further/manual action is needed. In the case of the Chart we need to update it in the chart as well, when the version changes.

## Initialize a database schema for a fresh environment
In Flyway we use baseline migrations ([ref](https://documentation.red-gate.com/fd/baseline-migrations-184127465.html)) that are identified by the SQL-files prefixed with "B" (for baseline) and "S" (for its old name, state scripts). The most recent baseline migration contains the full database schema up to and including that version. Flyway will use this script when initializing a fresh database schema. This is different from the baseline operation as described above: Here Flyway will manage the creation of database tables. 

## View info
To view the current database schema version and information about executed migration scripts, run the `info` command

> `docker-compose run flyway info`

## Resolving issues 

### Migrations have failed validation
Flyway uses checksums of migration scripts to validate state. If you alter a script after a certain database schema is already migrated to that particular version, you get a checksum mismatch.

To solve this, check at which script it goes wrong. See flyway documantion to know the impact of the `repair` command and then run:
> `docker-compose run flyway repair`
