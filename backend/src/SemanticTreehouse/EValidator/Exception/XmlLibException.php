<?php

namespace SemanticTreehouse\EValidator\Exception;

use Exception;
use LibXMLError;

class XmlLibException extends Exception
{
    private $errorMessage = "";

    public function __construct(array $errors)
    {
        $x = 0;
        foreach ($errors as $error) {
            if ($error instanceof LibXMLError) {
                $this->parseError($error);
                $x++;
            }
        }
        if ($x > 0) {
            parent::__construct($this->errorMessage);
        } else {
            parent::__construct("Unknown Error XmlException");
        }
    }

    protected function parseError(LibXMLError $error)
    {
        switch ($error->level) {
            case LIBXML_ERR_WARNING:
                $this->errorMessage .= "Warning $error->code: ";
                break;
            case LIBXML_ERR_ERROR:
                $this->errorMessage .= "Error $error->code: ";
                break;
            case LIBXML_ERR_FATAL:
                $this->errorMessage .= "Fatal Error $error->code: ";
                break;
        }

        $this->errorMessage .= trim($error->message) . "\n  Line: $error->line" . "\n  Column: $error->column";

        if ($error->file) {
            $this->errorMessage .= "\n  File: $error->file";
        }
    }
}
