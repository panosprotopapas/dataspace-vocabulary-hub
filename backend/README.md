# Semantic treehouse backend 

This sub-folder contains the backend code of the STH application.

## Structure

This is a Composer project that is checked by Static analyzer Phan and enforces PHP code style of PSR 12, with some PHPUnit unit tests.
The `src` folder is structured as follows. The main functionality is in [SemanticTreehouse subfolder](./src/SemanticTreehouse/). The `bootstrap` folder overwrites some of the Ampersand Prototype logic, e.g. by replacing generated queries with much more efficient queries, and the `api` folder holds the API paths with links to the implementing logic.
The `config` folder holds the Ampersand key values files, used to provide defaults for customizing the STH build and customizing the logging.

## Version upgrade policy

Some new functionality may require updates of composer dependencies, npm dependencies, and also docker images. Even adding some library may require updating the lock file, also influencing other dependencies. Our guidance is to be careful and monitor version upgrades also with respect to other functionalities. Even though the ^ and ~ annotations should provide guidance, upgrade of libraries requires attention, so checking this should be in the merge request. Adding dependencies can best happen through `composer require library-x` command, instead of manually adding to composer.json and running `composer update`.
