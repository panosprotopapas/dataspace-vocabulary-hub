# Backend testing
We use [PHPUnit](https://phpunit.de/) to perform backend tests. PHPUnit is a programmer-oriented testing framework for PHP.
It is an instance of the xUnit architecture for unit testing frameworks.

PHPUnit is added as dev dependency in the [composer file](../composer.json) and automatically installed when you run `composer install`. Please note that you have to change directory (cd) into the backend folder.

PHPUnit tests run as part of the linting phase during continuous integration as specified in our [ci/cd configuration](../../.gitlab-ci.yml).

## Run the tests manually
*Please note that you have to change directory (cd) into the backend folder.*

To run all Unit tests manually:
> `./lib/bin/phpunit`

The configuration of test suites are automatically picked up from [phpunit.xml](../phpunit.xml).

## Configuring tests
The [phpunit.xml](../phpunit.xml) contains the configuration of PHPUnit test suites. It looks something like:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<phpunit colors="true" bootstrap="lib/autoload.php">
    <testsuites>
        <testsuite name="Unit Tests">
            <directory>tests/Unit</directory>
        </testsuite>
    </testsuites>
</phpunit>
```

Please take a look at the PHPUnit documentation on the XML config file [here](https://phpunit.readthedocs.io/en/9.5/configuration.html#the-xml-configuration-file).
