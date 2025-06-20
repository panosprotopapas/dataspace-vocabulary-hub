# Changelog
We use [Semantic Versioning (https://semver.org/)](https://semver.org/)

Given a version number MAJOR.MINOR.PATCH, increment the:

1. MAJOR version when you make incompatible API changes,
2. MINOR version when you add functionality in a backwards compatible manner, and
3. PATCH version when you make backwards compatible bug fixes.

Additional labels for pre-release and build metadata are available as extensions to the MAJOR.MINOR.PATCH format. In our case this is e.g. `-alpha.1`, `-beta.1`, `-beta.2`.

Changelog categories (grouped by heading):
* New functionalities
* Bugfixes / UX improvements
* Build / deployment / environments related

## Unreleased changes

### New functionalities
### Bugfixes / UX improvements
### Build / deployment / environments related


## v3.6.0 (23 February 2025)

### New functionalities
* [Issue 1274](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1274) Pick up STH-specific annotation properties from SHACL property shapes by wizard

### Bugfixes / UX improvements
* [Issue 576](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/576) Sort 'Organizations' page
* [Issue 1205](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1205) Group meetings: show issues shorter. Example: #12 (closed)
* [Issue 1271](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1271) Add "new organization" button
* Add log to indicate that notification service is not enabled
* Refactor + fix + minor improvements to notification service

### Build / deployment / environments related
* Enable notification service for MR review environments
* Increase verbosity of worker (symfony console) when STH is set in debugMode


## v3.5.0 (6 February 2025)

### New functionalities
* [Issue 699](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/699) Copy an existing message model to a new version
* [Issue 1246](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1246) Add conceptual model for content-based access control

### Bugfixes / UX improvements
* [Issue 1178](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1178) Show EasyRdf (parse) error message to user
* [Issue 1196](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1196) Support lang tag of ^^rdf:HTML literal types
* [Issue 1262](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1262) Bug in rdf example generator when no target class nor datatype
* Update easyrdf to version 1.16. Fixes valid syntax for:
  * [Issue 598](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/598) Dot in QNames 
  * [Issue 1012](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1012) Whitespace between literal and lang tag
  * [Issue 1131](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1131) Boolean literal followed by dot or semicolon
* Refactor image upload functionality + fix for missing mime type for files from storage
* Fix generated frontend
* Fix in OwlAdapter to get definition for target class
* Improve performance of getting possible target elements for element mapping. Related to #1122

### Build / deployment / environments related
* [Issue 1194](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1194) SCSN env - Add menu item to link to documentation in gitbook
* Also update worker sidecar image in CICD scripts for rollout
* Automatic cleanup finished job of creating admin user after new Helm install
* Customize BDI-DIL environment
* Add explicit isCleanInstall tag for the helm chart
* Remove EVH from the Kustomize CI, added to the Helm pipeline
* [Update](https://getcomposer.org/doc/03-cli.md#update-u-upgrade) all PHP dependencies + [bump](https://getcomposer.org/doc/03-cli.md#bump) version constraints in composer.json
* CICD changes to be able to run on Gitlab.com managed runners; use STH group runner for dind
* CICD cleanup staging and production deployment jobs after migration to helm for all environments
* Helm chart allow to use mailhost without credentials and without the need for existing secret. Allow to skip TLS.


## v3.4.0 (3 December 2024)

### New functionalities
* [Issue 628](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/628) Add conceptual model for Notification service
* [Issue 688](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/688) Allow adding images to issues and other markdown fields
* [Issue 1115](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1115) Option to specify if additional sub elements are allowed in resulting schema
* [Issue 1134](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1134) Show 'owl:deprecated' clearly in ontology treeviews
* [Issue 1168](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1168) Nest subclasses in ontology treeviews
* [Issue 1170](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1170) Notifications: add async sending via queues
* [Issue 1196](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1196) Retrieve definition from dcterms subject property in Wizard
* [Issue 1216](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1216) Graph pattern UX first version
* [Issue 1232](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1232) Element treeview: add option to show target class
* [Issue 1259](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1259) Implement "new reply on issue" and "issue closed/reopened" notifications

### Bugfixes / UX improvements
* [Issue 1135](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1135) Add search to 'projects' dropdown in step 1 of wizard
* [Issue 1167](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1167) Message treeview: optimize loading possible properties.
* [Issue 1171](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1171) Validator: show clear error if unauthorized
* [Issue 1177](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1177) Validator page: fix network error from code editor
* [Issue 1184](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1184) Issue: show attachments
* [Issue 1211](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1211) Issues: show labels
* [Issue 1212](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1212) Issue: add "assigned to"
* [Issue 1214](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1214) Issues: allow filtering by label and assigned to
* [Issue 1218](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1218) Use the Russion doll style as default when requesting generated XML schema
* [Issue 1230](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1230) Issues: improve label colors when none or a light one is set
* [Issue 1231](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1231) Taxonomy treeview: improve search
* [Issue 1235](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1235) Taxonomy treeview: fix concepts shown on all panes
* [Issue 1236](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1236) Bugfix: Google cloud storage uniform bucket-level access is supported now
* [Issue 1241](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1241) Canvas: don't show unpublished message versions in search when you don't have the rights
* [Issue 1251](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1251) Show hidden (isVisible =false) elements in treeview when canvas is in edit mode
* [Issue 1252](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1252) Element treeview: update url when switching versions
* [Issue 1257](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1257) Fix broken deep link for elements in used by section of codelists
* [Issue 1265](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1265) Validator: fix max upload size message
* [Issue 1258](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1258) Issue: use status for open/closed only

### Build / deployment / environments related
* [Issue 812](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/812) Add Content Security Policy header
* [Issue 1155](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1155) Add merge request (review) deployments to CI/CD pipeline
* [Issue 1190](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1190) Add Graph Pattern API
* [Issue 1195](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1195) Add security headers to default values
* [Issue 1213](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1213) Add jobs that trigger staging/production deployments
* [Issue 1254](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1254) Changed the way the Flyway container image tag is selected
* In CI/CD jobs, pass $CI_COMMIT_SHORT_SHA as sth image tag variable to triggered helm deployment job
* Fixed a bug where file uploads don't work in MR Review environments
* Publish / release Helm chart when there are changes on push to main branch
* Bump Helm chart version to v1.0.0

## v3.3.0 (10 October 2024)

### New functionalities
* [Issue 1180](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1180) Set preferred language for a spec versions. Use this in the wizard for labels and definitions

### Bugfixes / UX improvements
* [Issue 1024](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1024) Improve "edit organization" screen
* [Issue 1093](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1093) Show base datatype in element details panel
* [Issue 1172](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1172) OAS generator target OpenAPI version 3.1.0 as it uses features introduced in this version
* [Issue 1174](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1174) Dropdown of mapping not entirely shown
* [Issue 1175](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1175) Fix login button in navbar almost invisible
* [Issue 1179](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1179) Bugfix issue with use of undefined property due to typo in OWL term. Add input validator for this
* [Issue 1183](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1183) Fix WebVOWL redirect in Helm environments
* The validator service now returns an insightfull error message when the proxied request is too large.
* Bugfix typo in migration script for #1180

### Build / deployment / environments related
* Complete refactor of AppComponent; spliting it up in several components
* Helm deployment related:
  * [Issue 1156](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1156) Helm make side services disableable, change layout of values
  * [Issue 1158](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1158) Helm Chart disable Data Volume in case of GCS enabled
  * [Issue 1159](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1159) Helm make GCS secretname customizable
* Add customizations for DPP environment

## v3.2.1 (11 September 2024)

### Bugfixes / UX improvements
* [Issue 1157](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1157) Bugfix 'Data entry is too long' in select statements of customized queries

### Build / deployment / environments related
* Helm deployment related:
  * [Issue 1148](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1148) Add JSON Validator configuration to Helm chart
  * [Issue 1152](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/1152) Add Flyway base migrations
  * [Issue 1153](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1153) Allow to add initial population and set admin account during setup of STH
  * [Issue 1156](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1156) Make side services disableable in Helm

## v3.2.0 (1 September 2024)

### New functionalities
* [Issue 819](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/819) Add option to concert RML to YARRRML in wizard export
* [Issue 998](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/998) Message treeview: add filter option for labels 
* [Issue 1078](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1078) Support wizard input of JSON schema with array at root
* [Issue 1099](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1099) Add tree view for ontology versions
* [Issue 1101](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1101) Allow to create message based on json or xml example
* [Issue 1109](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1109) Taxonomy treeview: add version dropdown
* [Issue 1130](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1130) Message treeview: allow moving element by drag and drop.

### Bugfixes / UX improvements
* [Issue 501](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/501) Message treeview: Add confirmation when clicking "add all"
* [Issue 758](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/758) Fix namespace prefix declarations in XSD generator
* [Issue 848](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/848) Allow user to create new spec in project
* [Issue 880](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/880) Translate spec type on spec card
* [Issue 880](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/880) Translate "recently viewed" type
* [Issue 967](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/967) Show issue supported by organization
* [Issue 994](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/994) Give seqNr view a max width
* [Issue 997](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/997) Add a wrapper element for root elements with mult max > 1 in XSD generator
* [Issue 1007](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1007) Fix: anonymous users (not logged in) can no longer submit issues and comments in STPE and SETU env 
* [Issue 1041](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1041) Replace XML related labels by more generic labels now we have JSON support included
* [Issue 1074](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1074) Canvas: attach details to pane they belong to
* [Issue 1082](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1082) Allow expand / collapse of 'projects' (lists of specifications) 
* [Issue 1094](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1094) Change order of element details panel + restructure Edit element interface
* [Issue 1104](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1104) Bugfix default on/off switch for additional business rules in validator configuration
* [Issue 1112](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1112) Show schema in validator UI for generated schemas
* [Issue 1113](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1113) Bugfix broken wizard based on json schema
* [Issue 1116](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1116) Keep selected element when switching between view and edit mode on Data Model Canvas
* [Issue 1117](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1117) Sort meetings within groups using meeting number and/or date
* [Issue 1118](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1118) Bugfix element sequence number from wizard data
* [Issue 1119](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1119) Element tree: fix switching versions
* [Issue 1127](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1127) Clicking `Used in` link to taxonomy version opens a pane with that taxonomy version
* [Issue 1128](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1128) Fix security issue with injection in issue forms
* [Issue 1138](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1138) Taxonomy: Publication date and status not shown correctly
* [Issue 1160](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1160) Wizard create: allow picking sample file with any extension
* [Issue 1161](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1161) Ontology class picker: auto-open after loading

### Build / deployment / environments related
* [Issue 1120](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1120) Add HedgeIoT logo to startpagina of EVH customization
* [Issue 1111](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1111) Upgrade to Angular 18
* Update EasyRdf library to an active fork: [sweetrdf/easyrdf](https://packagist.org/packages/sweetrdf/easyrdf)
* Complete refactor of validator frontend components
* Major restructuring of frontend folder and refactoring services and dependency injection


## v3.1.0 (20 July 2024)

### New functionalities
* [Issue 523](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/523) Add ontologies tree viewer
* [Issue 533](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/533) Wizard step 1: suggest root class when using ontology
* [Issue 834](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/834) Take into account domainless properties (that is implicit owl:Thing as domain) to select from in wizard
* [Issue 931](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/931) Improvements to wizard taking CSV input
* [Issue 960](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/960) Treeview: drag and drop elements to create mappings. Only in editor mode
* [Issue 970](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/970) Wizard create: add blank message option
* [Issue 1028](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1028) Wizard step 1: add json schema option
* [Issue 1033](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1033) Show creator / creation time for specs
* [Issue 1035](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1021) Include missing wizard functionality to handle `owl:someValuesFrom` restrictions
* [Issue 1044](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1044) Integrate JSON validator service in STH
* [Issue 1080](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1080) Treeview edit mode: Allow adding sub-element freely
* [Issue 1108](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1108) Data Model Canvas features:
  * Allow opening unrelated specifications
  * Allow to move panels freely
  * Edit element: move link to ontology (property and class URI) to first tab

### Bugfixes / UX improvements
* [Issue 676](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/676) Refactor backend extra endpoint specifications
* [Issue 680](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/680) Add submitter name (using display name) to issue and related discussion posts
* [Issue 681](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/681) Rename change requests (old term) to issues (new term) in model, database, backend and API
* [Issue 683](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/683) Add number of comments to issues overview
* [Issue 703](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/703) Bugfix filter issues for my organisation
* [Issue 1021](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1021) Bugfix recursion issue in wizard determining sub class structure
* [Issue 1023](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1023) Edit element: remember active tab
* [Issue 1025](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1025) CSV import: Convert csv column names to valid xml element names
* [Issue 1039](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1039) Small UX improvements to generated edit screens
* [Issue 1043](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1043) Move business rules up in edit Element > Value constraints tab
* [Issue 1060](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1060) Codelist: add sorting to table
* [Issue 1061](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1061) Refactor treeviews to 1 component to prepare for data model canvas
* [Issue 1065](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1065) Improve aligning of business rules in Element details panel
* [Issue 1067](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1067) Fix some HTTP errors not shown
* [Issue 1076](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1076) Element details path: add copy to clipboard button
* [Issue 1077](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1077) Treeview edit mode: fix possible child elements not loading
* [Issue 1079](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1079) Replace `id` with `$id` in JSON Schema export
* [Issue 1081](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1081) Treeview edit mode: no expandable possible child prop when only 1 targetSubClass is present
* [Issue 1083](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1083) Wizard step 1: css fixes, use json Pointer
* [Issue 1092](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1092) Sort version number in treeview version dropdown
* [Issue 1100](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1100) Don't show "must login" error for evalidator/info
* [Issue 1102](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1102) Fix performance of wizard option of domainless properties (see #834)
* [Issue 1092](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1092) Sort version number in treeview version dropdown
* Bugfix issue with incorrect $id in generated json schemas that causes issues in new json validator service
* Improve UX of all issues interface:
  * Filter on open issues by default
  * Add sort option (last comment and date created)
* Bugfix missing property click event emitter

### Build / deployment / environments related
* **Remove frontend v2**: The old frontend is not available anymore at '/v2' url
* Use default apache folder html instead of public to serve content
* Angular: upgrade to new template syntax and standalone components
* Add ampersand build scripts do development environment
* Bugfix issue in CI pipeline related to Node image
* Update to Angular v17.3
* Refactoring ontology tree view #523

## v3.0.1 (10 June 2024)

### Bugfixes / UX improvements
* [Issue 1011](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1011) Improve DCAT Distrbutions Export (add example message, use Name instead of STH ID in descriptions)
* [Issue 1048](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1048) Improve performance of interfaces that allow to select from all Artefacts, including the Edit issue/change request page
* [Issue 1063](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1063) Bugfix access to edit review comment interface. Change role from reviewer to beheerder (maintainer)
* [Issue 1064](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1064) Bugfix showing union codelist entries
* [Issue 1068](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1068) Bugfix hide syntax bindings for validator that are not enabled
* [Issue 1069](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1069) Show full path for element mappings
* [Issue 1071](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1071) Bugfix fatal error call to member function on null (occurred in treeview editor)
* [Issue 1073](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1073) Bugfix hide spreadsheet export button that is shown while not being logged in

### Deployment / environments related
* [Issue 1062](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1062) Fix for browser cache that prevents showing the new frontend application after rollout

## v3.0.0 (3 June 2024)

### New functionalities
* Message mapping functionality
  * [Issue 692](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/692) Highlight mapped elements
  * [Issue 693](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/693) Add related tree based on message mapping
  * Add overview of message mappings as menu item
  * Fix migration script
* Review functionality
  * [Issue 963](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/963) Add review comments for elements and codelists (not yet taxonomy concepts and other artefacts)
  * [Issue 978](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/978) Allow access to draft specifications by users with role Reviewer
  * [Issue 1055](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1055) Treeview: add filter: show only with open issues
* [Issue 993](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/993) Wizard PropertyDTO look for definition on range class if property has no definition
* [Issue 1017](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1017) Allow external codelists to have + show codelist entries

### Bugfixes / UX improvements
* [Issue 959](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/959) Bugfix adding syntax binding due to long loading times and fix syntax binding dropdown too wide
* [Issue 986](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/986) Bugfix creating new row in table when there are invariant rule violations
* [Issue 991](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/991) Bugfix create/edit element mappings in Edit element interface
* [Issue 1005](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1005) Bugfix showing BR after adding/removing existing BR to element
* [Issue 1050](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1050) Fix deleting wrong item in lists
* [Issue 1051](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1051) Hide all concepts list for taxonomy view.
* [Issue 1052](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1052) Move "no review comments" message up
* [Issue 1057](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1057) Atomic object: fix not updating options
* [Issue 1058](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1058) Don't ask user for additional confirmation when removing item from a list (non destructive action)
* Bugfix box templates for use case with creating new items in empty list
* Bugfix issue with review comments
* Upgrade prettier to better support ng new @if template syntax

### Deployment / environments related
* Update development environment
  * Add development-specific frontend and backend services to docker-compose.yml, enabling hot-reload for both
  * Add PHP-devtools service for use in combination with JetBrains PHPStorm for a fully containerized dev environment
  * Use Docker Compose profiles for intuitive building/starting/stopping of dev and/or prod builds of the application
  * Remove docker-compose.yml from .gitignore, and add docker-compose.local.example.yml as an example of a local compose file extending the default
* With migration script add new Reviewer role to accounts that already have Administrator, Beheerder and/or Account manager role
* Refactoring of validator and syntax binding related concepts, relations and interfaces. Preparation for introducing JSON validator

## v3.0.0-beta.4 / v2.22.0 (27 April 2024)

### New functionalities
* [Issue 885](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/885) Include more details in taxonomy exports
* [Issue 935](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/935) Accounts, edit allowed roles screen missing

### Bugfixes / UX improvements
* [Issue 919](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/919) Add short description of specification types in menu to add new specification
* [Issue 1001](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1001) Improve taxonomy export performance
* [Issue 1014](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/1014) Add Project Metadata Types and Add Hide Export option for taxonomy spec version and skosconcepts
* Update to Ampersand prototype framework v1.18.0

### Deployment / environments related
* [Issue 883](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/883) Change mentions of NEN2767-4 to NEN2767-4-2
* [Issue 989](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/989) Migrate artefact metadata to simplify database
* [Issue 999](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/999) Move STH_ID columns to end of table

## v3.0.0-beta.3 / v2.21.1 (10 Feb 2024)

### New functionalities
* [Issue 961](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/961) Allow to add labels to elements
* [Issue 962](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/962) Make development notes (mngmtNote) field editable; by only allowing one notes field

### Bugfixes / UX improvements
* [Issue 929](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/929) Fix element order in wizard for json schema and csv inputs
* [Issue 938](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/938) Add missing sort functionality to BOX TABLE template
* [Issue 953](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/953) Fix possible sub elements are not sorted correctly based on underlying ontology
* [Issue 954](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/954) Fix version menu showing wrong version for unpublished versions
* [Issue 956](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/956) Add used by other codelists to codelist overview
* [Issue 971](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/971) Fix for undefined resource at component initialization
* [Issue 972](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/972) Add missing menu item for business rules overview
* [Issue 973](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/973) Remove heading for empty list of syntax bindings in related trees menu
* [Issue 980](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/980) Allow to create/delete projects owner by groups in Edit group interface
* List unpublished versions for maintainers (having access to Edit specifcation interfaces)
* Also show empty projects; i.e. when there are no specifications to show

### Deployment / environments related
* [Issue 925](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/925) Change GCS storage client from opt-out to opt-in. Default is disabled now
* Restructure + bugfix Helm values file
* [PM issue 119](https://gitlab.com/semantic-treehouse/project-management/issues/119) Remove references to TNO specific deployment aspects


## v3.0.0-beta.2 / v2.21.0 (22 Jan 2024)

### New functionalities
* [Issue 839](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/839) Individuals of the range class are included in the wizard step 3 examples and schemas
* [Issue 840](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/840) Add API to create message model from CSV file upload
* [Issue 843](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/843) Implement UX designs for message models based on CSV
* [Issue 871](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/871) Add table view to projects page + improve spec cards
* [Issue 912](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/912) Push default STH and flyway images to public image registry
* [Issue 917](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/917) Allow viewing secondary trees in the wizard treeview
* Allow to edit certain technical details like elmPropertyUri, elmClassUri, elmBaseDatatypeUri and elmJsonPointer 

### Bugfixes / UX improvements
* [Issue 626](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/626) Remove deprecated relation `projectOrg[Project*Organization]`
* [Issue 665](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/665) Add check for duplicate names in sub elements. Display error to user in export
* [Issue 881](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/881) Taxonomy export: split structure in multiple columns
* [Issue 886](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/886) Replace UI label 'wizard' with 'edit' message model
* [Issue 893](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/893) Improve codelist page. Columns for added/removed dates
* [Issue 899](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/899) Bugfix missing button to create new objects in BOX templates
* [Issue 901](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/901) Add whitespace between validator and results
* [Issue 905](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/905) Bugfixes in headings and formatting output in wizard step 3
* [Issue 908](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/908) Add other views to 'recently viewed' section on homepage
* [Issue 910](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/910) Bugfix toggle 'Show used properties' should only be visible in edit mode
* [Issue 911](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/911) Bugfix 'validator' link on spec cards are not always displayed
* [Issue 913](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/913) Reduce whtiespace between projects on specification overview
* [Issue 914](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/914) Add loading indicator for validator information
* [Issue 915](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/915) Fix missing option to upload new version of file object
* [Issue 916](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/916) Bugfix broken link to business rules in validator UI
* [Issue 918](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/918) Improve issue view 
* [Issue 921](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/921) Fix missing specification version in 'see also' column
* [Issue 923](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/923) Add redirect to previous page after login triggered by user
* [Issue 926](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/926) Bugfix sorting versions in validator UI
* [Issue 928](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/928) Fix missing buttons for 'add all' and 'add next level descendants' in wizard step 2
* [Issue 930](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/930) Bugfix patches not working on resources that are in a root list interface
* [Issue 936](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/936) Bugfix AtomicFileObjectComponent calling backend too many times
* [Issue 941](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/941) Bugfix showing all tabs; adding scrollable tabs
* [Issue 942](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/942) Bugfix button to add next level descendents is wrongly shown in tree view viewing mode
* [Issue 943](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/943) Bugfix crud functionality on genereated non-uni root boxes
* [Issue 946](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/946) Bugfix DCAT export buttons should only be displayed when logged in
* [Issue 955](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/955) Bugfix large content cut of in text fields (e.g. in edit ontology version)
* Clarify class and basedatatype in technical details view
* Group possible properties by ObjectProperties and DatatypeProperties in wizard step 2
* Bugfix output folder of frontend dist by esbuild

### Deployment / environments related
* [PM Issue 190](https://gitlab.com/semantic-treehouse/project-management/issues/190) Update SETU welcome text
* [Issue 617](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/838) Update to PHP 8.3
* [Issue 784](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/784) Add helm charts for easy deployment of application
* [Issue 838](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/838) Update to Angular v17
* Publish helm charts in chart repo located at https://charts.semantic-treehouse.nl
* Dockerfile with frontend v3 is now the default Dockerfile
* Fix CI check for database structure file
* Restructure CI configuration + improve pipeline duration + fix repo for build cache
* Update to Ampersand prototype framework v1.17.0
* Update to PHP 8.3
* Update backend dependencies + add CI job to check for this
* Add CI job for frontend testing
* Add CI job for frontend linting
* Run all CI check jobs (except changelog) also on main branch
* Fix missing build argument for multi-language frontend

## v2.20.0 / v3.0.0-beta.1 (29 Nov 2023)
* [Issue 664](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/664) Individuals of the range class of a property are picked up by the FIT Wizard in Step 2
* [Issue 783](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/783) Add endpoint to export specs meta data in DCAT
* [Issue 854](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/854) Add endpoint for downloading JSON SchemaSpecs
* [Issue 887](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/887) Fix loading empty ontology (version) in WebVOWL viewer
* Frontend v3 related:
  * [Issue 378](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/378) Update treeview after editing element details
  * [Issue 690](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/690) Add functionality to create a new message model specification using the wizard
  * [Issue 768](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/768) Hide elements in taxonomy tree when using search filter
  * [Issue 789](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/789) Integrate + fix codebase Ampersand framework, including:
    * Show notifications from backend when editing via generated interfaces
    * Make sure you don't lose focus when switching fields in generated interfaces
    * Make sure generated interface values don't go out of sync with backend values
  * [Issue 793](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/793) Improve carousel of specifications by introducing hightlighted specifications 
  * [Issue 799](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/799) Review and update Dutch (nl) translation file
  * [Issue 814](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/814) Add buttons for DCAT-AP export in UI
  * [Issue 815](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/815) Allow editing element details
  * [Issue 820](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/820) Add missing templates for generated interfaces
  * [Issue 827](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/827) Add manual json schema specification overview page
  * [Issue 845](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/845) Add option to select target sub class in wizard step 2
  * [Issue 864](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/864) Add sorting for columns and download button in codelist overview
  * [Issue 869](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/869) Add option to show used properties in treeview wizard mode
  * [Issue 900](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/900) Bugfix routing for message-model
  * [Issue 903](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/903) Bugfix non-editable boolean component
  * [Issue 906](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/906) Bugfix character encoding in spec card description
  * Bugfix label instead of name for possible sub elements
  * Fix missing possible properties from superclasses
  * Improve edit element interface and its use in wizard view
  * Adapt Dockerfile(s) to handle multiple locales and serve default locale in root directory
* Environments:
  * [PM Issue 143](https://gitlab.com/semantic-treehouse/project-management/issues/143) Add frontend v3 customizations for SETU image
  * Set frontend v3 as default for KS, SETU, FEDeRATED, SUTC, STPE, EVH, SCSN and STH images
  * Use default STH image for ZEROW environment
  * Set NL locale as default for NEN image

## v2.19.3 / v3.0.0-alpha.5 (27 Oct 2023)
* [Issue 743](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/743) Bugfix showing subclasses of base datatypes in wizard
* [Issue 798](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/798) Add DIL to runner
* [Issue 801](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/801) Add version number to filename of message export to excel
* Frontend v3 related:
  * [Issue 754](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/754) Add custom metadata fields to tree view for messages and taxonomies
  * [Issue 778](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/778) Add internationalisation, add Dutch translation, add language switcher
  * [Issue 789](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/789) Fix generated interfaces, add links to them in manual interfaces
  * [Issue 789](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/789) Update shared ampersand modules
  * [Issue 794](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/794) Fix wrong order for highlighted version when selecting based on publication dates
  * [Issue 796](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/796) Project list: mark public projects
  * [Issue 816](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/816) Add role selector to v3
  * Fix issue with infinate loop when image-missing.png is not found

## v2.19.2 / v3.0.0-alpha.4 (22 Sept 2023)
* [Issue 736](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/736) Add tags in wizard oas output
* [Issue 738](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/738) Improve error reporting to user when json schema is not correct or cannot be used as input for the wizard
* [Issue 765](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/765) Add json schema preprocessor implementation
* [Issue 780](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/780) Bugfix WebVOWL viewer access to API endpoint due to signing key too short

## v2.19.1 / v3.0.0-alpha.4 (25 August 2023)
* [Issue 720](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/720) How to handle REFs for JSON Schema resolution
* [Issue 734](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/734) Fix issue with style property in json schema in wizard OpenAPI spec generator
* [Issue 744](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/744) JSON schema generator - ContentMediaType: base64 needs to be ContentEncoding: base64
* [Issue 750](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/750) Add functionality to specify taxonomy top level concepts
* [Issue 751](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/751) Bugfix in example generator with minimal multiplicity
* Frontend v3 related:
  * [Issue 685](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/685) Include icon in different specification overview pages
  * [Issue 721](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/721) Process feedback on new frontend
  * [Issue 745](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/745) Improve outline on start page. Sort cards by last publication date
  * [Issue 748](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/748) Restructure title, subtitle and definition for taxonomy concept and treeview element details.
  * [Issue 749](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/748) Allow for additional menu items
  * Specification card improvements: primary button and actions redefined, styling, skeletons while loading, download actions, ..
  * Improvement of specification pages: message model and taxonomy
  * Fix linking to validator
  * Add CI job to check if generated frontend files need to be updated
  * Add customizations for Ketenstandaard environment

## v2.19.0 / v3.0.0-alpha.3 (30 June 2023)
* [Epic 10](https://gitlab.com/groups/semantic-treehouse/-/epics/10) First implementation of JSON schema input for FIT wizard
* [Issue 383](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/383) Add functionality to select sub classes for element type in wizard
* [Issue 705](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/705) Move fixed config var oauthlogin.stateHashSecret to ENV var
* [Issue 722](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/722) Customize Federated Header (and add job to runner)
* [Issue 725](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/725) Fix + update issue with images of CI jobs
* [Issue 727](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/727) No URIs generated by wizard example generator
* [Issue 737](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/737) Add metamodel migration for new JsonSchemaSpec
* Bugfix issue with getting correct range class/datatype when SHACL shape applied
* Frontend v3 related:
  * [Issue 709](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/709) Add issue number to several issue related components
  * [Issue 714](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/714) Fix links to issue references
  * [Issue 717](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/717) Implement UI for Taxonomy concept view
  * [Issue 728](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/728) Improve search field - add ctrl-k and esc short keys
  * Fix group interface showing number of meetings and members and showing upcoming meeting(s)

## v2.18.1 / v3.0.0-alpha.2 (4 June 2023)
* [Issue 708](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/708) Fix typo in taxonomy export to spreadsheet
* Fix removed oauth identity provider images

## v2.18.0 / v3.0.0-alpha.2 (2 June 2023)
* [Issue 492](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/492) Pick up organization info from OAuth login resource information
* [Issue 604](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/604) Add csv download/export functionality for taxonomies
* [Issue 704](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/704) Remove environment specific backend config files
* Allow to disable creating non-existing accounts in OAuth login attempt
* Frontend v3 related:
  * [Issue 106](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/106) Improve page title including page name and environment name
  * [Issue 675](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/675) Add additional Dockerfile to prepare for switching from v2 to v3 frontend
  * [Issue 689](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/689) Add google tag for tracking page views
  * [Issue 694](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/694) Add usage note to taxonomy concept details panel
  * [Issue 698](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/698) Sort taxonomy concepts by sequence number. Fallback to label alphabetically
  * [Issue 700](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/700) Add alternative label to taxonomy concept details panel
  * Fix sorting in different user interfaces
  * Add setup for customer/community specific customizations
  * Remove parts from UI that are not yet implemented / supported by backend

## v2.17.1 / v3.0.0-alpha.1 (9 may 2023)
* [Issue 672](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/672) Merge new frontend (v3) code repo into subfolder in main STH repo
* Add 3.0.0-alpha.1 version of new frontend to virtual directory /v3/
* Add missing built-in types for mapping from xs types to json
* Add link to releases page for version info in footer

## v2.17.0 (7 april 2023)
* [Issue 559](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/559) Report login error to user to be able to diagnose what went wrong
* [Issue 599](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/599) Handle situation (show error message) when user cancels the authentication
* [Issue 631](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/631) Add OAuth integration for NEN. Includes refactoring of OAuth module
* [Issue 658](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/658) Remove constraint of non-duplicate account display name
* [Issue 660](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/660) Add MessageMapping API to match elements in tree view canvas
* Fix minor issues with OAuth login implementation. Trigger detailed logs when login attempt fails due to invariant violation

## v2.16.0 (10 march 2023)
* [Issue 447](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/447) Add backend functionality to upload icons/avatars at different locations (e.g. for specifications)
* [Issue 547](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/547) Embedded schematron specification doesn't seem to be picked up by validator
* [Issue 601](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/601) Support sorting for taxonomy concepts.
* [Issue 606](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/606) Add short description to data model for specs (UI needs it)
* [Issue 611](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/611) Add Energy Vocabulary Hub environment customization.
* [Issue 616](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/616) Update Node builder from 12 EOL to Node 14 LTS version
* [Issue 618](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/618) Create STH env for NEN 2767 (cont'd)
* [Issue 623](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/623) Bugfix JSON example generator
* [Issue 624](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/624) Extend Projects API to include additional info needed by new frontend
* [Issue 625](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/625) Add functionality to specify the highlighted version (for new frontend)
* [Issue 632](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/625) Increase session expiration limit to 5 days (was 4h)
* Move docker-compose.yml to gitignore and provide current one as docker-compose.yml.example.
* Add check for updated changelog in merge request pipeline

## v2.15.0 (25 january 2023)
* [Issue 564](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/564) First implementation of OpenAPI generator
* [Issue 570](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/570) Introduce base data types
* [Issue 581](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/581) Change tab name 'XML examples'
* [Issue 596](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/596) Change frontpage of BD4NRG environment
* [Issue 609](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/609) Add support for SHACL sh:targetSubjectsOf to determine restrictions on properties
* Remove BISON environment
* Add icon for Ketenstandaard environment

## v2.14.0 (18 november 2022)
* [Issue 536](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/536) Add 'path' to spreadsheet output of Message specification
* [Issue 566](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/566) Add filter to only show unbound elements in syntax binding
* [Issue 567](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/567) Strikethrough invisible element in syntax tree in editing mode
* [Issue 572](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/572) Bugfix validator output missing id attribute on failed assert
* [Issue 584](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/584) Implement data model and update views for element mappings and message mappings
* Fix bug introduced by #546. Filters were not applied anymore due to double 'show' method declaration
* [Issue 590](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/590) Create ZeroW environment
* [Issue 591](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/591) Improve customization + startpage of ZEROW environment
* [Issue 592](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/591) Fix browser rendering issue with large taxonomies
* Change of Ketenstandaard home page upon request KS

## v2.13.0 (7 october 2022)
* [Issue 527](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/527) Add SHACL output generator to FIT wizard
* [Issue 531](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/531) Update NEN front page.
* [Issue 546](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/546) By default use element label instead of name in treeview
* [Issue 548](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/548) Fix incorrect meta-population output causing Access denied error
* [Issue 556](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/556) Implement toggle XSD generation style Venetian Blind / Russian Doll
* [Issue 561](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/561) Add RDF example to wizard output
* [Issue 571](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/571) Bugfix in JSON example in wizard output
* [Doc Issue 9](https://gitlab.com/semantic-treehouse/documentation/issues/9) Move privacy statement to Semantic Treehouse landing page
* Update to Ampersand prototype framework v1.16.0
* Lower severity of invalid state parameter for OAuth login to NOTICE (instead of ERROR). Relates to #487
* Major refactoring of backend code, including:
  * Introduction of API Controllers, instead of anonymous functions
  * Put all API files together in folder: [api](./backend/src/api) and auto loading those files
  * Move classes about Taxonomy and Message specifications (incl. Element, ElementType classes) into new namespace `SemanticTreehouse\Specification`
  * Make code for RDF response reusable in new Trait `RdfContentTrait`

## v2.12.0 (22 july 2022)
* [Issue 340](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/340) Remove whitespace and empty fields in Codelist interface
* [Issue 532](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/532) Bugfix sorting release notes
* [Issue 535](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/535) Bugfix list of validator projects when API is requested with access-token instead of a session login
* [Issue 537](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/537) Bugfix merge of allowed values in multiple value restriction sets
* [Issue 539](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/539) Improve findability of validation artefacts; placed on Message model overview interface
* [Issue 541](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/541) Remove panel-warning style for unlocked message model (elements)
* [Issue 542](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/542) Bugfix loading schematron and example files in validator UI
* [Issue 543](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/543) Bugfix wrong mapping of floatDigits and length to interface labels
* Alpha release of new codelist functionality: exporting to spreadsheet and SKOS, possibility to migrate to Taxonomy and minor UI changes to Taxonomy views
* Add PHPUnit for unit testing backend implementation. Integrated in CI. Including first test as example.

## v2.11.0 (31 may 2022)
* [Issue 343](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/343) Feature to download/export message tree in spreadsheet format (.xlsx)

## v2.10.0 (6 may 2022)
* [Issue 416](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/416) First implementation of SHACL support as input for FIT wizard
* [Issue 504](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/504) Bugfix showing XML snippets in validation result
* SUTC Add logo Topsector to header and set start page to /Projects
* Codebase improvements using new PHP8 functionality
* Refactor wizard data; introducing Data Transfer Object (DTO) design pattern
* Refactor SHACL implementation (#416); introducing classes for SHACL NodeShape, PropertyShape and ShapesGraph
* Update to Ampersand prototype framework v1.15.1

## v2.9.1 (18 mar 2022)
* [Issue 518](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/518) Bugfix wizard functionality with properties that have max multiplicity of 0
* [Issue 519](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/519) Add support for qualified cardinality constraints to be used by the wizard

## v2.9.0 (5 mar 2022)
* [Issue 493](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/493) Bugfix linking new account to organization based on orgDomain part of emailaddress
* [Issue 508](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/505) Add YAML syntax for JSON schema output from FIT wizard
* Add GA4 for tracking all environments of *.semantic-treehouse.nl in single Google Analytics property

## v2.8.3 (11 feb 2022)
* [Issue 505](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/505) Directly redirect to login when there is only one OAuth option
* Update to Ampersand prototype framework v1.14.1
* Update all external backend libraries
* Refactor exception usage in backend
* [Issue 495](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/495) Adds BD4NRG Environment.
* Remove interface to list all Messages

## v2.8.2 (20 jan 2022)
* [Issue 486](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/486) Activate Google analytics for TNO environment
* [Issue 498](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/498) Provide feedback to user about global type definition issue in XML schema generator
* [Issue 499](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/499) Remove column roles from 'Accounts' overview list
* [Issue 502](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/502) Add support for local attribute type definitions in XSD generator of FIT wizard

## v2.8.1 (18 jan 2022)
* Bugfix missing example value for boolean datatype in XML and JSON example generator

## v2.8.0 (14 jan 2022)
* [Issue 496](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/494) Add generated JSON example to output of FIT wizard
* [Issue 500](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/500) Add last comment date to CR View View
* [Issue 501](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/501) Add alt label to taxonomy viewer.
* Update to PHP v8
* Update to Ampersand prototype framework v1.13.0
* Update Phan to v5 for static analysis of PHP backend

## v2.7.2 (6 dec 2021)
* [Issue 496](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/496) Bugfix FIT wizard due to API returning object instead of expected array
* [Issue 497](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/497) Change footer + add link to join us on Discord
* Update to Ampersand prototype framework v1.12.0 (includes Ampersand compiler v4.6.2)
  * Run `GET api/v1/admin/installer/checksum/update` to fix warning about unmatching model hash
* Add three icons for Ketenstandaard

## v2.7.1 (19 oct 2021)
* [Issue 409](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/409) Update of our CICD and source control setup. We now use main branch with release tags for (automatic) deployment.
* [Issue 481](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/481) Change owner/holder of an action point from Person to Representative
* [Issue 483](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/483) Replace old relation grpStd by projectGroup to show where groups are working on
* [Issue 487](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/487) Bugfix for situation of invalid state for OAuthlogin
* [Issue 489](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/489) Bugfix treeview showing dropdown when no visible subelements are available
* Fix for OAuth integration to allow for different name/label for Mijn Ketenstandaard. We now use the idp->handler instead
* Fix for participant_of claims to determine subscriptions for Ketenstandaard
* Remove need to configure redirect URL for OAuth login

## v2.7.0 (22 sept 2021)
* [Issue 403](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/403) **Restructure project folder** into subfolders: backend, frontend, migrations and model
* Update to Ampersand prototype framework v1.10.2
  * Fixes [Issue 159](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/159) Don't call API when leaving an input field and nothing has changed
  * Fixes [Issue 456](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/456) Show error message indicating that a file upload is to large
* Update to Ampersand prototype framework v1.10.3
  * Fixes [Issue 109](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/109) Redirect back to page after (OAuth) login
* [Issue 172](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/172) Bugfix treeview: allow to switch between editing and viewing mode
* [Issue 177](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/177) Enforce element names to be valid xml tag names
* [Issue 235](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/235) Indicate where Markdown syntax is supported
* [Issue 248](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/248) Drop role "WG member". Access control to related interfaces is now content based
* [Issue 252](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/252) Add explicit button to edit codelist entry in 'New/edit codelist' interface
* [Issue 253](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/253) Bugfix validator shows up before authentication wall is loaded
* [Issue 258](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/258) Don't show (incorrect) element details panel when loading in treeview
* [Issue 273](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/273) Only allow access to groups for groupmembers and administrators
* [Issue 280](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/280) Complete XML + JSON schema generator with value restrictions
* [Issue 288](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/288) Add field to specify release notes for versions of specifications
* [Issue 302](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/302) Bugfix issue with empty rule set for evalidator
* [Issue 326](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/326) Handle situation when OAuthLogin is aborted/failes
* [Issue 336](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/336) Allow to unlock specification versions and after that unlock single elements to fix issues
* [Issue 341](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/341) Remove ticketing module that is not used; functionality can be reintroduced later by means of issues combined with change requests.
* [Issue 361](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/361) Bugfix also copy root element data & element metadata to new version
* [Issue 372](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/372) Finish migration from STH v1.x to v2.x
* [Issue 375](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/375) Several bugs community portal regarding group memberships and meeting memberships
* [Issue 389](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/389) Add check on rdf syntax when uploading/inserting ontology specifications
* [Issue 390](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/390) Add loading spinner to FIT wizard step 3 outputs (schema, example, rml)
* [Issue 396](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/396) Add navigation for specifications in 'Edit project' interface + related bugfixes
* [Issue 397](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/397) Add placeholder in case taxonomy has no concepts and auto-select first concept if there are any
* [Issue 412](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/412) Add functionality to store schematron object content in database next to filesystem
* [Issue 414](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/414) Improved validator UI
  * Changed default for validator endpoint to https://evalidator.nl/api/xml/validate
  * Removed fixed part of endpoint '/validation-request'
  * Display max file upload size to user
  * When > 10k lines, don't show XML editor (to prevent performance issues in browser)
* [Issue 424](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/424) Disable validate button when request is empty
* [Issue 439](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/439) Bugfix UI for project overview to row wrap multiple specifications correctly
* [Issue 444](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/444) Add creator organization to all specification views (next to acknowledgements for authors and contributors)
* [Issue 446](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/446) Bugfix issue with invisible elements that have visible sub elements
* [Issue 449](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/449) Bugfix missing syntax binding for tree structures that are references to other messages
* [Issue 455](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/455) Make change request labels visible in 'View change request' interface
* [Issue 457](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/457) Use skos:definition, dc11:description, dc:description and rdfs:comment as definition
* [Issue 464](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/464) In treeview details panel: order XML examples by syntax name
* [Issue 466](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/466) Bugfix FIT wizard add all descendants: skip properties with multiplicity constraint of max 0
* [Issue 467](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/467) Use most specific (smallest) property restrictions in FIT wizard
* [Issue 468](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/468) Remove blue/yellow/gray coloring in element details in treeview UI
* [Issue 470](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/470) Add functionality for Taxonomy specifications (viewer and editor). Includes a basic SKOS exporter
* [Issue 474](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/474) Bugfix viewing name of related artefact (e.g. element) at discussion posts and other links
* [Issue 475](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/475) Bugfix missing crProject link for newly created change requests
* Adapt 'Change request' interface to generic style of STH
* Access control update: distinguish between account specific roles and derived roles from organizational and subscription based roles
* In kubernetes cluster, mount environment specific configuration files from configmap. See [README](./backend/config/env/README.md)
* Remove environment specific configuration files from being baked into the image. See [README](./backend/config/env/README.md)
* Bugfix elmHasPred constraint: multiple elements can share the same predecessor
* Bugfix FIT wizard API calls: show invariant violations that prevent transaction commit
* FIT wizard step 3: add placeholder for CSV syntax. Not implemented yet
* FIT wizard step 2: English is pref language; awaiting [Issue 436](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/436) for multi language suppport

### Migration notes 2.6 --> 2.7
* Upload metamodel additions in every environment. See [json population](./migrations/v2.7.0-metamodel.json)
* Update environment variable `STH_VALIDATOR_ENDPOINT`. Append with `/validation-request`. See Issue #414
* Update interface roles for Class, Community portal, Groups, Group and View review comments. Set to appropriate role. Remove role WG member. See Issue 248
* Update interface roles for EvalidatorInfo (SYSTEM), EValidatorMessages (User), ExampleObject (System). Remove role EVALIDATOR. See Issue #253

## v2.6.0 (15 jul 2021)
* [Issue 264](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/264) Functionality to invite groups to view a specific project
* [Issue 370](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/370) Group permission model customizable
* [Issue 461](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/461) Allow to export/import access control settings
* Add subscriptions to automatically provide access to certain groups/projects. Subscriptions can be populated from other sources (e.g. OAuth resource data)
* Update to Ampersand prototype framework v1.10.1

## v2.5.1 (6 jul 2021)
* [Issue 451](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/451) STPE changes to homepage
* Increase max run count for exec-engine from 10 (default) to 20. To allow for cleanup/removal of larger tree structures
* Workaround for issue with qualified property URIs caused by bug in EasyRdf library. See https://github.com/easyrdf/easyrdf/issues/275

## v2.5.0 (4 jul 2021)
* [Issue 450](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/450) Allow for specific metadata annotations for elements (reusing annotations from ontology)
* 5/6/21 Hotfix: json object shown in change request interface; must be project label with navigation links

## v2.4.0 (1 jul 2021)
* [Issue 366](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/366) Add column Project for overview of change requests
* [Issue 427](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/427) Remove status field of change requests. CRs can be marked open/closed and have labels attached
* Bugfix: Also list Specification and SpecVersion references in CR view.
* Bugfix: Support for non-uni relations in BOX SELECT template

## v2.3.0 (20 may 2021)
* Update to Ampersand prototype framework v1.10.0 (needed for update on OAuth module)
* Improve OAuth login flow. When registrating new accounts, fill user profile data
* [Issue 395](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/395) Integrate with Ketenstandaard identity server
* FIT wizard: add button to add next level descendants for a given element
* 9/6/21 Hotfix "Typed property SemanticTreehouse\SIAM\ProfileData::$firstName must not be accessed before initialization"

## v2.2.2 (15 april 2021)
* Update to Ampersand prototype framework v1.9.3 to hotfix issue introduced in v1.9.2

## v2.2.1 (14 april 2021)
* [Issue 392](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/392) Improve performance significantly for all FIT wizard related apis
* Update to Ampersand prototype framework v1.9.2 to fix performance issue with query optimizations

## v2.2.0 (13 april 2021)
* Add switch to (not) prefix property names with domain class name in ontology export functionality of STH v1
* Show additional documentation for spec versions of type external specification
* Adapt to template changes to prepare for upgrade to Ampersand prototype framework v1.9.0
* Update to Ampersand prototype framework v1.9.1
* Add Microsoft account OAuth login option for all environments
* FIT Wizard improvements
  * Support for annotation properties from sxml namespace (output of Topbraids XSD to OWL feature)
  * Refactoring of code that determines possible sub elements
  * Add API method that allows to bulk add the complete next level of sub elements for the whole message definition

## v2.1.3 (10 feb 2021)
* [Issue 437](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/437) Bugfix error in link to file objects API
* Add functionality to upload a new version for an existing file object (using interface 'Edit upload')
* Cleanup unused VOWL template and controller

## v2.1.2 (9 feb 2021)
* [Issue 295](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/295) Allow to sort/order file objects
* [Issue 357](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/357) Upgrade usage of EasyRdf library to version >= 1.0.0
* [Issue 435](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/435) Return original file name when downloading fileobject
* Update to Ampersand prototype framework v1.8.6 (required for update of EasyRdf lib to v1.x)

## v2.1.1 (3 feb 2021)
* Set totallity constraint for RELATIONs specProject, specId and isVersionOf
* Validator UI: don't show spec name in version select box

## v2.1.0 (29 jan 2021)
* [Issue 400](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/400) FIT wizard: error when root element is not set to visible.
* [Issue 419](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/419) Treeview: bugfix collapse arrow when element is in active path
* [Issue 422](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/422) Make all messages automatically “visible”
* [Issue 425](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/425) Bugfix hide elements in syntax tree that are not visible
* [Issue 426](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/426) Validator UI: sort available examples by name
* [Issue 428](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/428) Bugfix in view of references to Artefacts
* [Issue 431](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/431) Bugfix time zone format in generated XML examples
* [Issue 432](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/432) Bugfix in content-type when downloading documents from STH
* Update to Ampersand prototype framework v1.8.5
* Add environment for customer BISON (remove demo for DOVA)

## v2.0.2 (26 jan 2021)
* [Issue 423](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/423) Bugfix incorrect XML schema generation

## v2.0.1 (23 jan 2021)
* [Issue 420](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/420) Hide message models versions from validator UI that cannot be validated
* [Issue 421](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/421) Bugfix missing migration link for newly created schematron objects

## v2.0.0 (22 jan 2021)
Bump version to new release

## v2.0.0-rc.3 (11 januari 2021)
* [Issue 280](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/280) First naive implementation of global complexTypes in XSD generator
* [Issue 285](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/285) Don't prefix attributes with @. Add tooltip.
* [Issue 297](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/297) Add option to set if additional schematron files are included or not
* [Issue 347](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/347) Support for mutliple syntax bindings (also for validator)
  * Syntax bindings are registered for MessageModelVersions. This allows to also enable validator functionality for older message definitions that don't have a Message in Semantic Treehouse
  * Added project selector to validator UI
* [Issue 404](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/404) Add php linter to CI pipeline
* [Issue 413](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/413) Fix warning Interface id 'xyz' specified as accessible interface, but this interface is not defined
  * Run metamodel installer for this to take affect: GET ../api/v1/admin/installer/metapopulation
* Update to Ampersand prototype framework v1.8.4
* Add php static analyzer (Phan) to CI pipeline
* Refactor TreeView frontend code

## v2.0.0-rc.2 (23 december 2020)
* [Issue 352](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/352) Adapt interface boxes to new Ampersand templates. See [Ampersand issue #1084](https://github.com/AmpersandTarski/Ampersand/issues/1084)
* Update to Ampersand prototype framework version 1.8.2
  * Incl. changes to the configuration of the OAuthLogin module. See: https://github.com/AmpersandTarski/prototype/releases/tag/v1.8.0
* [Issue 356](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/352) Use Google Cloud Storage API instead of local filesystem (with NFS mount)
  * Currently only implemented for DOVA demo, FIT and KS staging environment
  * Configure bucket name using env STH_GCS_BUCKET_NAME
* [Issue 371](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/371) Add publication date for specification versions
* [Issue 380](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/380) Bugfix link to ontology export and webvowl viewer
* [Issue 391](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/391) Add codelists, restrictions, examples, and more from ontology to message model when using FIT wizard
* [Issue 394](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/394) Use sth:xmlTag in FIT wizard if specified in ontology
* [Issue 399](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/399) Bugfix missing element type in details window
* [Issue 402](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/402) Add Flyway functionality to automate database migrations
* Bugfix: don't automatically delete sub elements of invisible elements
* Cleanup and remove import parts of old ONIMEX module (ontology import export)

## v2.0.0-rc.1 (24 november 2020)
* [Issue 228](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/178) Refactor STH conceptual model; 1 message = 1 standard
  * [Issue 373](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/373) Show by which message models an ontology specification is used
* FIT wizard (including XSD, JSON schema and RML generator)
  * [Issue 155](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/155) Add option to add all possible sub elements for a certain element
  * [Issue 195](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/195) Add element definition and usage notes to generated XSD
  * [Issue 221](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/221) Implement default OWL cardinality constraints in FIT wizard

## v1.6.9 (5 november 2020)
* [Issue 274](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/274) Sort group meetings by date desc
* [Issue 362](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/362) Copy element usage notes to next version
* Improve ontology export to prepare for migration to Semantic Treehouse v2.0
  * [Issue 56](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/56) Add Value constraint OWL constructs
  * [Issue 59](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/59) Add language to literals in ontology

## v1.6.8 (5 october 2020)
* [Issue 331](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/331) Evalidator: bundle and limit (max 5) violations per rule
* [Issue 367](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/367) Bugfix don't show non-visible elements in 'used by' list for codelists
* SETU - Update homescreen tile about new releases

## v1.6.7 (13 aug 2020)
* [Issue 137](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/137) Add default sort order for displaying messages in 'Standard' interface
* [Issue 161](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/161) Fix issue in treeview. List with all elements must contain all loaded elements, not only the direct children
* [Issue 178](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/178) Use explicit version of Ampersand prototype compiler in Dockerfile
  * Remove relation `stdMngmtOrg`. The project owner relations `projectOrg` and `projectAccount` replace this functionality
* [Issue 353](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/353) Bugfix gdpr flag and note not copied from predecessor message defintion
* In treeview, show `standard version name` instead of `message name + (standard version name)` in the header
* Simplify docker-compose file to make local testing easier
* Ampersand prototype framework is published on [Packagist](https://packagist.org/packages/ampersandtarski/prototype); package added as dev dependency to allow for easier code completion for STH project specific extensions

## v1.6.6 (11 juni 2020)
* [Issue 317](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/317) Add SCSN logo in navbar + adapt home page
* [Issue 319](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/319) Optimizations in Dockerfile
* [Issue 321](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/321) Remove database credentials from git
* [Issue 328](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/328) Bugfix unsupported schematron flag in case of no flag
* Hide (not disable) message versions in validator that are not marked as 'show in validator'
* Add elmXPath and elmExampleObject(s) to copy procedure when creating a new version of a message
* Update to Ampersand prototype framework v1.5.1 to allow to set database user and password using environment variable

## v1.6.5 (7 mei 2020)
* [Issue 286](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/286) Replace unmaintained library phpexcel. Use phpoffice/phpspreadsheet instead
* [Issue 316](https://gitlab.com/semantic-treehouse/semantic-treehouse/-/issues/316) Bugfix missing icons in SCSN environment
* Improve docker build by removing php composer as seperate buildstage. Platform deps are now checked
* Add CI script for SETU, STPE, SCSN and SUTC environments

## v1.6.4 (24 april 2020)
* [Issue 200](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/200) Show name and standard for work items of rules 'Signal possible propertyDomain/propertyRange/subClassOf updates'
* [Issue 275](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/275) Rearrange 'Group' interface to support for long lists of members and meetings. Now split into different tabs
* [Issue 281](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/281) Add labels for change requests
* [Issue 296](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/296) Change tooltip for gdpr flag to 'This element is assessed as personal data'
* [Issue 306](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/306) Don't use local php session record anymore. Instead use database to check for last access timestamp
* [Issue 300](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/300) Add posibility to edit xml syntax binding specs for elements
* [Issue 310](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/310) Allow more log levels for schematron validation result
* [Issue 311](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/311) Show attached service acccounts (accOrg) in organization view
* Remove relation grpStdVersion[Group*StdVersion] which was not used by customers. Less = more.
* Use explicit version of Ampersand prototype framework. Start with v1.5.0. See https://github.com/AmpersandTarski/prototype/releases
* Allow to configure validator endpoint url using environment variable `STH_VALIDATOR_ENDPOINT`

## v1.6.3 (16 april 2020)
* [Issue 298](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/298) Allow to edit the name of additional schematron rules as specified as shown in validator
* [Issue 305](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/305) Add svrl report to validator UI. Users can view detailed validation report
* [Issue 307](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/307) Bug in filing new change request from treeview
* Add support for Google Error Reporting (using specific log formatter)
* Validator: separate business rule validation and codelist checks in two different schematron files

## v1.6.2 (8 april 2020)
* [Issue 283](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/283) Handle multiple violations of the same rule/assert in new validator implementation
* [Issue 290](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/290) Use our own webvowl deployment (webvowl.semantic-treehouse.nl) instead of visualdataweb.de
* [Issue 299](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/299) Change display 'Schematron specification' to 'Validation rules' in evalidator UI

## v1.6.1 (7 april 2020)
* [Issue 164](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/164) Replace full namespace by prefix in validation response from new eValidator implementation
* [Issue 250](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/250) New eValidator implementation using PH-Schematron library (supports XSLT2.0 functions)
* [Issue 270](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/270) Allow to deselect certain schematron validation files in eValidator
* [Issue 277](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/277) Bugfix invalid schematron due to empty namespace prefix
* [Issue 284](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/284) Place each rule in its own pattern
* Bugfix in processing evalidator response. Flag is set on <sch:failedAssert> element, not <sch:firedRule>
* Bugfix in processing evalidator response. Don't parse original xml message when malformed

## v1.6.0 (20 february 2020)
* **Prepared for deploying with docker in kubernetes cluster**
* Update config structure for different environment.
* Improve logging when using docker containers. I.e. log to stdout and stderr
* Migrate to Ampersand v4 CLI
* Moved persistent user-data (e.g. uploads) for different projects/customers to subdirectory in data-folder. Needed for containerization of backend application
* Don't bake mysql.dbHost setting into image, but instead pick up from environment config

## v1.5.9 (28 november 2019)
* [Issue 265](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/265) Bugfix missing pattern id in schematron output
* [Issue 266](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/266) Bugfix in editing value restrictions for properties
* [Issue 269](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/269) Bugfix showing identifier of business rules when editing property or element
* Remove unnecessary relation projectIsListed. A project is now public or not. Public projects are visible to all users.

## v1.5.8 (15 october 2019)
* [Issue 134](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/134) Add metadata fields to artefacts. Allow these to be configurable per project
* [Issue 143](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/143) Adds Project to the all messages view.
* [Issue 223](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/223) UI improvement: evalidator link uit tool menu halen
* [Issue 224](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/224) Make header logo's clickable to navigate to home
* [Issue 231](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/231) Implement partial search functionality for treeview
* [Issue 238](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/238) Bugfix in showing change requests in details panel in treeview
* [Issue 251](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/251) Allow to delete Organizations and Representatives. Loose coupling between Representative and GroupMembership
* [Issue 255](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/255) Bugfix max url length exceeded. Default was 260 chars. Increased to 1024
* [Issue 257](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/257) Bugfix evalidator error when no flag is set for a business rule. Default flag in schematron output is now 'error'
* Introduction of MeetingMember concept to objectify the registry of meeting presence by representatives. Supports guest members
* UI improvement: remove lock icon for locked elements, messages, classes and properties. Now only unlocked items are indicated

## v1.5.7 (23 september 2019)
* Bugfix in persisting tree view filter settings after refresh (mandatory and gdprflag)
* Bugfix labels REMOVED and NOT VISIBLE were not shown in Element and Edit Element interfaces
* Bugfix whitespace in treeview when filters are applied
* UI improvement in element details window in tree view
* Hide namespace prefix in path in element details window in tree view (request of Ketenstandaard)
* Remove direct use of sessionStorage. Use controller function in between
* Fix issue with selecting the right database host. We now specify the sqlHost using Ampersand build yaml. Docker overwrites this with cmd swich
* **Add Semantic Treehouse privacy statement versie 13 sept 2019**
* [Issue 171](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/171) Add explanation of grey elements in syntax binding tree using on-hover text
* [Issue 214](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/214) Add functionality to edit sequence nr for properties. Used when creating messages
* [Issue 215](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/215) Add functionality to delete (unlocked) business rules
* [Issue 217](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/217) Reintroduce functionality to specify that a property is implemented as an XML attribute by default
* [Issue 222](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/222) Fix access control to eValidator API by making config project specific
* [Issue 237](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/237) Remove option to add/delete Person via the '+'-menu. They must be added/removed via Edit organization

## v1.5.6 (2 september 2019)
* Bugfix issue with initial sort setting for several tables (see commit)
* Bugfix issue with XML example column not big enough. It was TEXT (max 64k chars), it is now MEDIUMTEXT (max 16777k chars)
* Change projectVisible into projectIsListed to have more intuitive meaning of functionality. Only affects public projects
* Improve UI for displaying business rules. Fixes wrapping of BR text in tree view element details window
* Enlarge element defintion text and place above all information in element details view
* Add functionality to set element namespaces equal to the message namespace instead of the linked properties
* [Issue 182](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/182) Bugfix regarding session storage on IIS. Fixed in all STH production environments

## v1.5.5 (23 august 2019)
* [Issue 201](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/201) Fix element path issue with _NULL. Path is not stored in database anymore but calculated/queried by customized SQL query for ElementPath VIEW.
* [Issue 206](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/206) Imporve vague terms as used in eValidator settings for a message. And minor UI improvement in Edit version interface
* [Issue 212](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/212) Fix overcrowded sub elements list in editing mode
* Improve usability of business rules. Includes 'used by' views, better labels and functionality to add new rules
* Bugfix in eValidator. Wanneer een rule een categorie kreeg toegewezen kwam deze niet meer terecht in de schematron validatie set

## v1.5.4 (19 august 2019)
* Add all [XML Schema built-in datatypes](https://www.w3.org/TR/xmlschema-2/) to default import sheet. Also added to SETU, Ketenstandaard, STPE and SCSN environments
* Implement union codelists. I.e. codelists that consists of other codelists.

## v1.5.3 (6 august 2019)
* Bugfix in optimized class view. Classes were not shown when not in a version
* [Issue 198](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/198) Bugfix element details panel. Not sure why this fix works, but we're moving to Angular 2 anyway.
* [Issue 199](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/199) Bugfix 404 error for API interfaces shown as link in UI. Fixed in development of Ampersand Prototype framework. [See commit](https://github.com/AmpersandTarski/Prototype/commit/7924ff504d586d41139f3d91b0acdbb6712a16bd)

## v1.5.2 (15 july 2019)
* Implement dynamic RBAC. Accessible interfaces for roles are now queries from database instead of generated json files. This is a new implementation in Ampersand and prototype framework v1.3.0
* [Issue 182](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/182) Set session timeout to 4h instead of 1h
* [Issue 183](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/183) Bugfix in syntax binding paths that are not shown. Specifically in SETU env.
* [Issue 184](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/184) Refactor customized views. Replace ng-repeat pattern for uni expressions using new requireArray() helper function
* [Issue 185](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/185) Display error message when no connection. This is fixed in Ampersand prototype framework.
* [Issue 187](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/187) Add interface to list all groups for WG members.
* [Issue 188](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/188) Bugfix meeting presence dropdown. Minor change to related interfaces
* [Issue 190](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/190) Add column role to People interface. Make it a sortable table.
* [Issue 191](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/191) Bugfix navigating to previous/next versions in treeview details panel. Also show version of element in header.
* [Issue 192](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/192) Bugfix 'Method not allowed' for DELETE request. Removing WebDAVModule in web.config is somehow needed. Not sure why.
* [Issue 194](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/194) 'Standard' icon is klikbaar. Fixed by update in myNavToInterfaces directive in Ampersand prototype framework.

## v1.5.1 (10 july 2019)
* Move config files to more easy deploy without manual steps
* Allow role labels to be editable
* Refactoring: make Representative a specialization of Person

## v1.5.0 (1 july 2019)
* UI improvement for many interfaces. Less whitespace because label is placed above data in default ROWS box template
* Bugfix issue where schematron validation link to API is shown when not available
* [Issue 105](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/105) XML snippets for messages (root elements) are automatically visible in validator
* [Issue 135](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/135) Allow xml snippets to be editable
* [Issue 157](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/157) Add project scope (organization / account), allow projects to be marked as public and view hidden projects in your own scope.
* [Issue 180](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/180) Bugfix Q&A not working
* [Issue 181](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/181) Add GDPR / AVG flag and note for elements
* Add filter settings to semantic tree view
* Several bugfixes in ontology importer
* Remove standardAbbr because it causes to much administration for new standards (especially when users are allowed to create their own)
* Improvements to ontology import functionality
* New messages must be instantiated from Classes (not properties)
* Major refactoring of Person,Organization,Account and Group administration
  * [Issue 48](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/48) Introduction of CONCEPT Representatives (combi of Person-Org) and GroupMembership (combi of Representative-Group)
  * Adapted interfaces (including 'My account')
  * Cleanup and removal of unused relations and SIAM files
* Add default admin account for new deployments

## v1.4.2 (18 may 2019)
* [Issue 37](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/37) Add Markdown support for change requests, usage notes and descriptions

## v1.4.1 (25 february 2019)
* Add role Anonymous to sessions. When a user logs in, this role is removed by rule 'Clear allowed session roles'
* Several bugfixes (see commit messages)
* Adapt to refactored internal of Ampersand prototype framework

## v1.4.0 (18 february 2019)
* [Issue 147](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/147) Bugfix ontology not accessible for external WebVOWL viewer
* [Issue 140](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/140) Element view always shown next to treeview
* [Issue 144](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/144) Edit element view is now shown next to treeview
* Add functionality for dynamic navigation menu
* Improve treeview UI: allow multiple elements to be selected and support multiple syntax binding trees
* Refresh menu merged with extension menu items in Ampersand prototype framework
* Add javascript rules via jshint + fix issues
* [Issue 119](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/119) Babeljs transpiler added in gulpjs of Ampersand prototype framework
* Allow for message defintions (and elements) without an reference to an ontology property

## v1.3.1 (28 january 2019)
* Introduce distinction between internal and external codelist. Allows for automatic eValidator checks and better presenation in CL interface
* eValidator - Add automatic checks for codelist values
* [Issue 146](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/146) Bugfix session login time out issue

## v1.3.0 (18 january 2019)
* Update to new Ampersand version (> v3.13.0) and prototype framework (> v1.1.0) Includes:
  * Update to php version >= 7.1.
  * Fix for redirect-after-login bug
  * Fix session timeout bug
  * Security fix renew session id after login [Fixes #142](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/142)
  * Update LinkedIn OAuth API
  * Auto reload javascript resources after update [Fixes #123](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/123)
  * No user interfaces are generates anymore for API interface definitions
  * For more details see: [Ampersand prototype changelog](https://github.com/AmpersandTarski/Prototype/blob/development/changelog.md)
* Add overview of datatypes that use a builtin base datatype to 'ClassUsedBy' interface
* Add functionality to link to message models that are defined in other environments of Semantic Treehouse

## v1.2.2 (12 november 2018)
* Don't show namespace prefix in semantic tree (except for alt text). Add ns to Element ifc
* Reverse use of propertyXMLTag as elmName for new elements. This should be used for generating syntax bindings (not implemented yet), not for semantic messages
* Minor improvements to edit Property/Class/Element interfaces
* Bugfix [Issue 124](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/124)
* Bugfix [Issue 125](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/125)
* Bugfix [Issue 126](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/126)
* Bugfix [Issue 127](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/127)
* Bugfix [Issue 128](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/128)
* BugFix [Issue 129](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/129)
* [Issue 131](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/131) Allow to delete unlocked messages

## v1.2.1 (9 november 2018)
* [Issue 79](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/79) Add possibility to change order of projects (group of standards) and standards within a project
* [Issue 28](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/28) Fix wrap for long element names in tree view
* Add icon/info in treeview and element interface to indicate it is a reference to another element
* Add info icon for fixed value and syntax binding in Element interface
* Minor bugfixes
* Use propertyXMLTag as elmName when creating new Elements. propertyXMLTag is now mandatory

## v1.2.0 (6 november 2018)
* Add feature for syntax bindings and provide tree viewer with additional syntax binding tree

## v1.1.5 (24 oktober 2018)
* [Issue 116](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/116) Bug fix incorrect label 'removed' for classes and properties
* [Issue 117](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/117) Change terminology of standards view. Data model -> Message model(s)
* [Issue 118](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/118) Improve 'used by' overview for classes
* Add 'used by' overview for properties. Including subproperties and elements (in messages) that are based on the property
* Bugfix TreeView: subelements of refTo elements were not loaded

## v1.1.4 (25 september 2018)
* [Issue 112](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/112) Display element header as 'removed' and color red when marked as not visible
* [Issue 115](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/115) Sort 'Accounts' interface by 'Last login' desc by default
* [Issue 110](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/110) Max number of characters for note (in note icon) increased from 100 to 255 chars.

## v1.1.3 (10 september 2018)
* [Issue 94](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/94) Add possibility to open the tree view with any given element
* Added usage of codelist by elements to Codelist view
* Bugfixes:
 * autofill of classLocalName and propertyLocalName
 * minor styling (css) in list items

## v1.1.2 (10 july 2018)
* Add option to specify organizations that support a change request. The organization of the submitter is automatically added.
* [Issue 102](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/102) New footer design. Including version number and semantic treehouse logo

*Before here changes were not logged systematically*

## v1.1.1
* Codelist entry annotations, including status and note
* Option to hide ontology export link/functionality (switch available for standard versions)
* [Issue 50](https://gitlab.com/semantic-treehouse/semantic-treehouse/issues/50) Add message XML example objects that can be edited and selected in the eValidator

## v1.1.0
* Introduction of **ontology import/export** functionality
* Many many other features that are not systematically documented in a changelog

## v1.0
* Initial release
