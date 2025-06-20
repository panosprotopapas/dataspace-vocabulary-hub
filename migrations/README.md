# Migrations

A couple of things need updating after Ampersand model changes in .adl or .ifc files:

- SQL tables, this is done using the Flyway migration tool.
- Ampersand Metamodel, this mainly involves Interfaces of the UI andmaking these interfaces viewable in the UI and menu bar.
- Flyway version in the Chart deployment template. This would be necessary when a new SQL migration applies, then the Flyway command with the version should be updated. It is located in the deployment initcontainer resource description template.

## Flyway

Database migrations, see the [readme there](flyway/README.md).

## Metamodel migration scripts

Any time an interface is added or removed, we need to add metamodel changes in order to migrate the metamodel to hold the new interfaces. The alternative is a metapopulation re-install and that will lose all customizations to the metamodel (like roles and rights, and menu bar).

1. Design the metamodel.json and save it according to filename convention of the release that it will be in `vx.y.z-metamodel.json`. Look at previous examples for how to. Empty lists like atoms are not necessary to include.
1. Test by uploading to staging. If you've rolled out your features to a staging (through MR) you can test your file using one of them. This has to be done by dragging the json file into the 'Population Importer' available to admins in the UI.
1. If necessary, Ampersand needs a checksum update because it notices you've changed the model. This is done using an Ampersand API admin call (HTTP GET on `/api/v1/admin/installer/checksum/update`).
1. If it worked, apply 2 and 3 to other staging envs as well.
1. After release, apply to all production envs.

These are two manual steps that need to be performed.

This prevents that we have to re-install and thereby lose all the custom rights and menu items for this environment.

## Automation

Flyway migrations are automatically picked up, metamodel not. For metamodel, manual action is required using popluation importer for every env. In the future we might automate this (through flyway as well, eg.).
