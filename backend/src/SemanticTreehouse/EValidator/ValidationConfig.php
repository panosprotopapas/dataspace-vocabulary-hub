<?php

namespace SemanticTreehouse\EValidator;

use Ampersand\Misc\Settings;

/**
 * Configuration class that extracts relevant environment variables and app-set settings for the validation task.
 */
readonly class ValidationConfig
{
    public function __construct(private Settings $settings)
    {
    }

    public function getXmlValidatorServiceEndpoint(): string
    {
        // Determine the endpoint of the validator
        $url = $this->settings->get('EValidator.validatorServiceEndpoint', 'https://evalidator.nl/api/xml/validate');
        $envUrl = getenv('STH_VALIDATOR_ENDPOINT', true);
        if ($envUrl !== false) {
            $url = $envUrl; // overwrite config when environment variable is set
        }

        return $url;
    }

    public function getJsonValidatorServiceEndpoint(): string
    {
        return getenv('STH_JSON_VALIDATOR_ENDPOINT', local_only: true)
            ?: $this->settings->get(
                'EValidator.jsonValidatorServiceEndpoint',
                'https://evalidator.nl/api/json/validate'
            );
    }

    public function getDataDirectory(): string
    {
        // TODO: now temporarily set to GCS pathPrefix. Make this more generic
        return getenv('STH_GCS_PATH_PREFIX', local_only: true)
            ?: $this->settings->get(
                'GoogleCloudStorage.pathPrefix',
                ''
            );
    }
}
