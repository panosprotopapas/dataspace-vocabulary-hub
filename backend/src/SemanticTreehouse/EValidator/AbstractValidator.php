<?php

namespace SemanticTreehouse\EValidator;

use Psr\Log\LoggerInterface;
use SemanticTreehouse\EValidator\JSON\JsonValidator;
use SemanticTreehouse\EValidator\Response\ValidationResponse;
use SemanticTreehouse\EValidator\XML\XmlValidator;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\ServerErrorException;
use Symfony\Contracts\HttpClient\Exception\TransportExceptionInterface;

abstract class AbstractValidator
{
    /**
     * Resolves to a concrete AbstractValidator extension for a given syntax.
     *
     * @param Syntax $syntax
     * @return class-string<AbstractValidator>
     */
    public static function resolveForSyntax(Syntax $syntax): string
    {
        return match ($syntax) {
            Syntax::Xml => XmlValidator::class,
            Syntax::Json => JsonValidator::class,
        };
    }

    public function __construct(
        protected readonly ClientValidationRequest $clientRequest,
        protected readonly ValidationConfig $config,
        protected readonly LoggerInterface $logger,
    ) {
    }

    /**
     * Validate the given message.
     *
     * @phan-suppress PhanTypeInvalidThrowsIsInterface
     *
     * @throws ServerErrorException
     * @throws BadRequestException
     * @throws TransportExceptionInterface
     */
    abstract public function validate(string $message): ValidationResponse;
}
