<?php

namespace SemanticTreehouse\Specification\JsonSchema;

use Ampersand\Core\Atom;
use Ampersand\Exception\BadRequestException;
use Ampersand\Exception\NotFoundException;
use SemanticTreehouse\Exception\ServerErrorException;
use SemanticTreehouse\FIT\JSON\JSchemaHelper;
use Swaggest\JsonSchema\Schema;

/**
 * Class used in export of JSON Schema Spec Version to API endpoint for download.
 */
class JsonSchemaSpecificationVersion
{
    public function __construct(
        public string $id,
        protected string $localContent,
        protected ?Schema $schema = null
    ) {
    }

    public static function getByAtom(Atom $versionAtom): self
    {
        if (!$versionAtom->exists()) {
            throw new NotFoundException("Unknown json schema spec version: '{$versionAtom->getId()}'");
        }

        $links = $versionAtom->getLinks('localContent[JsonSchemaSpecVersion*HugeContent]');
        if (empty($links)) {
            throw new BadRequestException("No content specified for json schema spec version: '{$versionAtom->getId()}'");
        }
        if (count($links) > 1) {
            throw new ServerErrorException("Multiple content fields specified for localContent[JsonSchemaSpecVersion*HugeContent]. This should not be possible");
        }

        $data = '';
        foreach ($links as $link) {
            $data .= $link->tgt()->getId();
        }
        $version = new self(id: $versionAtom->getId(), localContent: $data);

        return $version;
    }

    public function isEmpty(): bool
    {
        return $this->localContent === '';
    }

    public function getJsonSchemaObject(): Schema
    {
        // Delayed load pattern.
        if ($this->schema !== null) {
            return $this->schema;
        }

        if ($this->isEmpty()) {
            throw new BadRequestException("No content specified for json schema spec version: '{$this->id}'");
        }

        // Try import Schema content.
        try {
            $json = json_decode($this->localContent);
            $sch = Schema::import($json);
        } catch (\Exception) {
            throw new ServerErrorException("Can't parse content into a json schema. Check contents of JSON Schema spec version: '{$this->id}'.");
        }
        $schema = JSchemaHelper::assertSchemaFromSchemaContract($sch);
        if ($schema === null) {
            throw new ServerErrorException("Parsed contents is not a usable JSON Schema. Check contents of JSON Schema spec version: '{$this->id}'.");
        };

        // Succesful parse should be cached in field.
        return $this->schema = $schema;
    }
}
