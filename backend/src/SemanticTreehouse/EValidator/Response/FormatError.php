<?php

namespace SemanticTreehouse\EValidator\Response;

use DOMNode;
use SimpleXMLElement;

readonly class FormatError
{
    public static function fromDOMNode(DOMNode $error, ?SimpleXMLElement $validatedXML = null): self
    {
        $error = simplexml_import_dom($error);
        $errorMessage = $error->ErrorMessage;

        // Replace use of long namespace uris by prefix defined in validated xml message
        if (!is_null($validatedXML)) {
            $namespaces = $validatedXML->getDocNamespaces(false);
            foreach ($namespaces as $prefix => $uri) {
                $search = '{' . $uri . '}'; // in xml error the uri is surrounded by {}
                $replace = ($prefix === '') ? '' : $prefix . ':';
                $errorMessage = str_replace($search, $replace, $errorMessage);
            }
        }

        return new self(
            (int) $error->ErrorLevel,
            (int) $error->ErrorCode,
            (int) $error->ColNr,
            (int) $error->LineNr,
            $errorMessage,
            $error->LineTxt,
        );
    }

    public static function fromJsonResponse(array $errorArray): self
    {
        return new self(
            level: null, // TODO if needed
            code: null, // TODO if needed
            column: self::extractInt($errorArray, 'colNumber'),
            line: self::extractInt($errorArray, 'lineNumber'),
            message: $errorArray['errorMessage'] ?? null,
            lineText: null,  // TODO if needed
        );
    }

    private static function extractInt(array $arr, string $key): ?int
    {
        return array_key_exists($key, $arr) ? (int)$arr[$key] : null;
    }

    public function __construct(
        public ?int $level,
        public ?int $code,
        public ?int $column,
        public ?int $line,
        public ?string $message,
        public ?string $lineText,
    ) {
    }

    public function toArray(): array
    {
        return [
            'level' => $this->level,
            'code' => $this->code,
            'column' => $this->column,
            'line' => $this->line,
            'message' => $this->message,
            'lineText' => $this->lineText,
        ];
    }
}
