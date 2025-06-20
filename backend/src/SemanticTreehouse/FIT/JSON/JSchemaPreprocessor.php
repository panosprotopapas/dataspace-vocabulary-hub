<?php

namespace SemanticTreehouse\FIT\JSON;

use Ampersand\Log\Logger;
use SemanticTreehouse\Exception\InvalidConfigurationException;
use Symfony\Component\HttpClient\HttpClient;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\ServerErrorException;

class JSchemaPreprocessor
{
    public static function getSchemaFromUrl(string $url): string
    {
        $client = HttpClient::create();
        $logger = Logger::getLogger('FIT');

        
        $logger->debug("JSCHEMA PREPROCESSOR REQUEST for url '{$url}'");

        $response = $client->request('POST', self::getServiceEndpointUrl() . '/prepare', [
            'headers' => [
                'Content-Type' => 'application/json',
            ],
            'body' => json_encode([
                'url' => $url
            ]),
        ]);

        $statusCode = $response->getStatusCode();
        $responseData = $response->getContent(false); // param false to prevent throwing an exception/error on 3/4/5xx status codes
        
        $responseData = json_encode(json_decode($responseData, false), JSON_PRETTY_PRINT);
        
        $logger->debug("JSCHEMA PREPROCESSOR RESPONSE (code {$statusCode}):");
        $logger->debug($responseData);
        
        switch ($statusCode) {
            case 200: // Ok
                return $responseData; // don't decode, because we return the string value of the json schema
            case 400: // Bad request
                throw new BadRequestException($responseData, $statusCode);
            case 500: // Server error
            default:
                throw new ServerErrorException($responseData, $statusCode);
        }
    }

    protected static function getServiceEndpointUrl(): string
    {
        // Determine the endpoint of the validator
        $envUrl = getenv('STH_JSCHEMA_PREPROCESSOR_ENDPOINT', true);
        if ($envUrl === false) {
            throw new InvalidConfigurationException("No endpoint provided for JSCHEMA PREPROCESSOR. Please set env variable 'STH_JSCHEMA_PREPROCESSOR_ENDPOINT'");
        }

        return $envUrl;
    }
}
