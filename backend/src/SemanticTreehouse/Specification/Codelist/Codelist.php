<?php

namespace SemanticTreehouse\Specification\Codelist;

use Ampersand\Interfacing\Resource;
use SemanticTreehouse\Exception\NotFoundException;
use Ampersand\Interfacing\ResourceList;

use function SemanticTreehouse\Utils\flatmap;

class Codelist
{
    /**
     * @var \SemanticTreehouse\Specification\Codelist\Codelist[]
     */
    public array $isUnionOf = [];

    /**
     * @var \SemanticTreehouse\Specification\Codelist\CodelistEntry[]
     */
    protected array $codelistEntries = [];

    public function __construct(
        public string $id,
        public ?string $name = null,
        public ?string $note = null,
        public ?string $externalUrl = null,
        public ?string $lastUpdate = null,
        public bool $isExternal = false,
        public bool $isSubset = false,
    ) {
    }

    public static function getCodelistById(string $id): self
    {
        $codelists = ResourceList::makeFromInterface($id, 'CodelistData')->getResources();

        if (empty($codelists)) {
            throw new NotFoundException("No codelist found with id '{$id}'");
        }

        return self::fromInterfaceData($codelists[0]); // just pick the first item in the list. It's the only one
    }

    /**
     * @param boolean $includeUnionOf if this list is a union of other codelists, specifies if those codes are included recursively
     * @return \SemanticTreehouse\Specification\Codelist\CodelistEntry[]
     */
    public function getCodelistEntries(bool $includeUnionOf = true): array
    {
        if ($includeUnionOf && !empty($this->isUnionOf)) {
            return array_values(
                array_merge(
                    $this->codelistEntries,
                    flatmap(fn (Codelist $cl) => $cl->getCodelistEntries(true), $this->isUnionOf)
                )
            );
        }

        return $this->codelistEntries;
    }

    protected static function fromInterfaceData(Resource $data): self
    {
        $codelist = new self(
            id: $data->mandatoryValue('id'),
            name: $data->value('name'),
            note: $data->value('note'),
            externalUrl: $data->value('externalUrl'),
            lastUpdate: $data->value('lastUpdate'),
            isExternal: $data->value('isExternal') ? true : false,
            isSubset: $data->value('isSubset') ? true : false,
        );

        foreach ($data->all('isUnionOf') as $codelistData) {
            $codelist->isUnionOf[] = self::fromInterfaceData($codelistData);
        }

        foreach ($data->all('codes') as $cleData) {
            $codelist->codelistEntries[] = new CodelistEntry(
                id: $cleData->mandatoryValue('id'),
                code: $cleData->value('code'),
                description: $cleData->value('description'),
                dateAdded: $cleData->value('dateAdded'),
                dateRemoved: $cleData->value('dateRemoved'),
                status: $cleData->value('status'),
                notes: $cleData->values('notes')
            );
        }

        return $codelist;
    }
}
