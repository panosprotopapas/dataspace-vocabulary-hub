<?php

use Google\Cloud\Storage\StorageClient;
use League\Flysystem\Filesystem;
use League\Flysystem\GoogleCloudStorage\GoogleCloudStorageAdapter;
use League\Flysystem\GoogleCloudStorage\PortableVisibilityHandler;
use SemanticTreehouse\Exception\InvalidConfigurationException;

use function SemanticTreehouse\Utils\paramToBool;

/** @var \Ampersand\AmpersandApp $ampersandApp */
global $ampersandApp;
$settings = $ampersandApp->getSettings();

/**
 * The credentials will be auto-loaded by the Google Cloud Client.
 *
 * 1. The client will first look at the GOOGLE_APPLICATION_CREDENTIALS env var.
 *    You can use ```putenv('GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json');```
 *    to set the location of your credentials file.
 *
 * 2. The client will look for the credentials file at the following paths:
 * - windows: %APPDATA%/gcloud/application_default_credentials.json
 * - others: $HOME/.config/gcloud/application_default_credentials.json
 *
 * If running in Google App Engine, the built-in service account associated with the application will be used.
 * If running in Google Compute Engine, the built-in service account associated with the virtual machine instance will be used.
 */

$gcsEnabled = getenv('STH_GCS_ENABLED');
// When environment var is not set
if ($gcsEnabled === false) {
    $gcsEnabled = paramToBool($settings->get('GoogleCloudStorage.enabled'));
} else {
    $gcsEnabled = paramToBool($gcsEnabled);
}

// When enabled, set Google Cloud Storage as filesystem
if ($gcsEnabled) {
    $storageClient = new StorageClient(
        [ 'projectId' => $settings->get('GoogleCloudStorage.projectId')
        ]
    );

    // Determine bucket name
    $bucketName = getenv('STH_GCS_BUCKET_NAME');
    if ($bucketName === false) {
        $bucketName = $settings->get('GoogleCloudStorage.bucketName');
    }

    $bucket = $storageClient->bucket($bucketName);
    if (!$bucket->exists()) {
        throw new InvalidConfigurationException("Google cloud bucket does not exist: '{$bucket->name()}'");
    }

    // Configuration options required to get uniform bucket-level access to work
    // See: https://stackoverflow.com/questions/72218066/flysystem-google-cloud-storage-adapter-uniform-bucket
    $filesystemConfig = [
        'visibility' => PortableVisibilityHandler::NO_PREDEFINED_VISIBILITY,
        'directory_visibility' => PortableVisibilityHandler::NO_PREDEFINED_VISIBILITY,
    ];

    $filesystem = new Filesystem(
        new GoogleCloudStorageAdapter(
            $bucket,
            prefix: $settings->get('GoogleCloudStorage.pathPrefix', ''),
            defaultVisibility: PortableVisibilityHandler::NO_PREDEFINED_VISIBILITY,
        ),
        $filesystemConfig,
    );

    $ampersandApp->setFileSystem($filesystem);
}
