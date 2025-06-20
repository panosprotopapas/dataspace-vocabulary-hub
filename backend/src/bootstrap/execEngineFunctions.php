<?php

use Ampersand\Rule\ExecEngine;
use SemanticTreehouse\FIT\JSON\JSchemaPreprocessor;

ExecEngine::registerFunction('PreProcessJsonSchema', function (string $specVersionId, string $url) {
    /** @var \Ampersand\Rule\ExecEngine $this */

    // Call the preprocessor component
    // FIX exceptions from method call are catched by ExecEngine. Find way to give correct error to user.
    $result = JSchemaPreprocessor::getSchemaFromUrl($url);

    // Store the resulting json schema in relation `localContent[JsonSchemaSpecVersion*HugeContent]`
    ExecEngine::getFunction('InsPair')->call($this, 'localContent', 'JsonSchemaSpecVersion', $specVersionId, 'HugeContent', $result); // @phan-suppress-current-line PhanUndeclaredThis
});
