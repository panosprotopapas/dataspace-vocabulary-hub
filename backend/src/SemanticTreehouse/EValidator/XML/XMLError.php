<?php

namespace SemanticTreehouse\EValidator\XML;

use DOMNode;
use SimpleXMLElement;

class XMLError
{
    /**
     * Undocumented variable
     *
     * @var int|null
     */
    public $colNr;
    
    /**
     * Undocumented variable
     *
     * @var int|null
     */
    public $lineNr;

    /**
     * Undocumented variable
     *
     * @var string|null
     */
    public $lineTxt;

    /**
     * Undocumented variable
     *
     * @var int|null
     */
    public $errorLevel;

    /**
     * Undocumented variable
     *
     * @var int|null
     */
    public $errorCode;

    /**
     * Undocumented variable
     *
     * @var string|null
     */
    public $errorMessage;

    public function __construct(?int $colNr = null, ?int $lineNr = null, ?string $lineTxt = null, ?int $errorLevel = null, ?int $errorCode = null, ?string $errorMessage = null)
    {
        $this->colNr = $colNr;
        $this->lineNr = $lineNr;
        $this->lineTxt = $lineTxt;
        $this->errorLevel = $errorLevel;
        $this->errorCode = $errorCode;
        $this->errorMessage = $errorMessage;
    }

    public static function fromDOMNode(DOMNode $error, ?SimpleXMLElement $validatedXML = null): XMLError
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
        
        return new XMLError(
            (int) $error->ColNr,
            (int) $error->LineNr,
            $error->LineTxt,
            (int) $error->ErrorLevel,
            (int) $error->ErrorCode,
            $errorMessage
        );
    }
}
