<?php

namespace SemanticTreehouse\EValidator\JSON;

use Ampersand\Exception\BadRequestException;
use JsonException;
use SemanticTreehouse\EValidator\AbstractValidator;
use SemanticTreehouse\EValidator\ClientValidationRequest;
use SemanticTreehouse\EValidator\Response\ValidationResponse;
use SemanticTreehouse\EValidator\Response\FormatError;
use SemanticTreehouse\Exception\ServerErrorException;
use SemanticTreehouse\FIT\JSON\JSchemaGenerator;
use Swaggest\JsonSchema\InvalidValue;
use Swaggest\JsonSchema\Schema;
use Symfony\Component\HttpClient\HttpClient;
use Symfony\Contracts\HttpClient\Exception\HttpExceptionInterface;
use Symfony\Contracts\HttpClient\Exception\TransportExceptionInterface;
use Symfony\Contracts\HttpClient\ResponseInterface;

class JsonValidator extends AbstractValidator
{
    public function validate(string $message): ValidationResponse
    {
        $requestBody = $this->makeRequestBody($message);
        $response = $this->makeValidationRequest($requestBody);

        try {
            $data = json_decode($response->getContent(), true, flags: JSON_THROW_ON_ERROR);
        } catch (HttpExceptionInterface $httpException) {
            // TODO: Some responses should trigger a 400 to frontend, some a 500.
            switch ($httpException->getCode()) {
                case 413: // HTTP 413 Content Too Large
                    throw new BadRequestException(
                        "The provided source file and schemas are too large. Total validation payload may not exceed 50 megabytes.",
                        code: 413,
                        previous: $httpException
                    );
                    break;
                default:
                    throw new ServerErrorException(
                        "JSON validator responded with code {$httpException->getCode()}: {$httpException->getResponse()->getContent(false)}",
                        previous: $httpException
                    );
                    break;
            }
        } catch (JsonException $exception) {
            throw new ServerErrorException('JSON validation request failed: Could not decode external validator response from JSON', previous: $exception);
        }

        if (!is_array($data)) {
            throw new ServerErrorException('JSON validation request failed: Decoded response is not an array.');
        }
        $this->logger->debug('JSON VALIDATOR RESPONSE: ' . json_encode($data));

        return new ValidationResponse(
            isSyntaxValid: $data['syntaxValid'],
            isSchemaValid: $data['schemaValid'],
            areBusinessRulesValid:  $data['rulesValid'],
            syntaxErrors: ['error' => array_map(FormatError::fromJsonResponse(...), $data['syntaxErrors'] ?? [])],
            schemaErrors: ['error' => array_map(FormatError::fromJsonResponse(...), $data['schemaErrors'] ?? [])],
            businessRulesReport: [],
            svrlReports: [],
            originalRequest: $requestBody
        );
    }

    /**
     * @return string[]
     * @throws InvalidValue
     */
    private function getSchemaJsons(ClientValidationRequest $request): array
    {
        $manualSchemas = $request->jsonSchemaSpecificationVersions();
        $rootNode = $request->getRootNodeId();

        if (! $request->includeGeneratedSchema() || is_null($rootNode)) {
            return $manualSchemas;
        }

        $generatedSchema = JSchemaGenerator::fromMessageId($rootNode);
        return [json_encode(Schema::export($generatedSchema)), ...$manualSchemas];
    }

    private function makeRequestBody(string $message): array
    {
        return [
            'file' => $message,
            'schemas' => $this->getSchemaJsons($this->clientRequest),
            'rules' => [] // TODO when supported by JSON Validator
        ];
    }

    /**
     * Create a validation request, and execute it. Returns the original request body and the validation response.
     *
     * @phan-suppress PhanTypeInvalidThrowsIsInterface
     *
     * @param array $requestBody
     * @return ResponseInterface
     * @throws ServerErrorException
     * @throws TransportExceptionInterface
     */
    private function makeValidationRequest(array $requestBody): ResponseInterface
    {
        $encodedBody = json_encode($requestBody)
            ?: throw new ServerErrorException('Unable to create JSON validation request: JSON encoding of body failed');

        $this->logger->debug('JSON VALIDATOR REQUEST: ' . $encodedBody);

        $response = HttpClient::create()
            ->request('POST', $this->config->getJsonValidatorServiceEndpoint(), [
                'headers' => [
                    'Content-Type' => 'application/json'
                ],
                'body' => $encodedBody,
            ]);

        return $response;
    }
}
