<?php

namespace SemanticTreehouse\EValidator\XML;

use DOMDocument;
use DOMXPath;

class XPathHelper
{
    /**
     * Checks if xpath expression is valid, i.e. can be used by libxml in PHP
     * PHP libxml only support XPath 1.0 (not >= 2.0)
     */
    public static function validateXPathExpression(string $xpathExpression): bool
    {
        $domDoc = new DOMDocument();
        $domXPath = new DOMXPath($domDoc);

        return $domXPath->query($xpathExpression) !== false;
    }

    public static function convertToXPath10(string $xpathExpression): string
    {
        // XPath 1.0 does not support `*:` selector
        // Replace `/path/to/*:somenode` by `/path/to/*[local-name() = 'somenode']`
        $xpathExpression = preg_replace_callback(
            '/\*:([A-Za-z0-9]*)(\[(.*?)\])?/',
            function (array $matches) {
                return isset($matches[2]) ? "*[local-name() = '$matches[1]' and ($matches[3])]" : "*[local-name() = '$matches[1]']";
            },
            $xpathExpression
        );

        return $xpathExpression;
    }
}
