<?php

namespace SemanticTreehouse\EValidator\XML;

use SemanticTreehouse\EValidator\AbstractValidator;
use SemanticTreehouse\EValidator\ClientValidationRequest;
use SemanticTreehouse\EValidator\Response\ValidationResponse;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\ServerErrorException;
use Symfony\Component\HttpClient\HttpClient;

class XmlValidator extends AbstractValidator
{
    /**
     * @throws ServerErrorException
     * @throws BadRequestException
     */
    public function validate(string $message): ValidationResponse
    {
        $validationDocument = $this->createValidationDocument($message, $this->clientRequest);
        $validationResponse = $this->executeValidationRequest($validationDocument);

        return $validationResponse->toClientValidationResponse();
    }

    protected function createValidationDocument(string $message, ClientValidationRequest $clientRequest): XmlValidationRequest
    {
        $request = new XmlValidationRequest();

        $request->setXMLDocument($message);

        $schemaPath = $clientRequest->getSchemaPath();
        if (!is_null($schemaPath)) {
            $request->setSchemaPath($schemaPath);
        }

        foreach ($clientRequest->getSchematronPaths() as $path) {
            $request->addSchematronPath($path);
        }

        foreach ($clientRequest->getSchematronRuleSets() as $ruleSet) {
            $request->addSchematronRuleSet($ruleSet);
        }

        return $request;
    }

    protected function executeValidationRequest(XmlValidationRequest $document): XmlValidationResponse
    {
        $client = HttpClient::create();
        
        $this->logger->debug("EVALIJAVA REQUEST:");
        $this->logger->debug($document->toXML(forLogging: true));

        $response = $client->request('POST', $this->config->getXmlValidatorServiceEndpoint(), [
            'headers' => [
                'Content-Type' => 'application/xml',
            ],
            'body' => $document->toXML(),
        ]);

        $statusCode = $response->getStatusCode();
        $responseData = $response->getContent(false); // param false to prevent throwing an exception/error on 3/4/5xx status codes
        
        $this->logger->debug("EVALIJAVA RESPONSE (code {$statusCode}):");
        $this->logger->debug($responseData);
        
        switch ($statusCode) {
            case 200: // Ok
                return XmlValidationResponse::fromXmlString($responseData, $document);
            case 400: // Bad request
                throw new BadRequestException($responseData, $statusCode);
            case 500: // Server error
            default:
                throw new ServerErrorException($responseData, $statusCode);
        }
    }
}
