<?php

namespace SemanticTreehouse\FIT\Wizard;

use Ampersand\Interfacing\ResourceList;
use Ampersand\Model;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;

abstract class AbstractAdapter
{
    /**
     * Method to provide ClassDTO for a given element
     * It uses the imported ontologies by the message specification the element belongs to
     * The ClassDTO data is presented in the Wizard UI for the user to select properties
     * to add as sub elements
     */
    abstract public function getClassDTOForElement(ElementInterface $element): ClassDTO;

    /**
     * Specifies the preferred language to be used when getting labels, definitions, notes and other
     * literals from the conceptual model
     *
     * Use 2-letter language code
     */
    public string $prefLanguage = 'en';

    /**
     * Method to provide ClassDTO for owl:Thing for a given message specification
     * This includes the list of generic properties that are available for any given element type / class
     */
    public function getClassDTOForThing(): ClassDTO
    {
        return ClassDTO::fromUnknown("ClassDTO for owl:Thing not defined in Wizard abstract adapter");
    }

    /**
     * Adds SubElements to the input parent element based on the propertyDTO info and metadata.
     *
     * @param \SemanticTreehouse\Specification\MessageModel\ElementInterface $parent
     * @param array<\SemanticTreehouse\FIT\Wizard\PropertyDTO> $propertyDTOs
     * @param \Ampersand\Model $model
     * @param bool $skipMaxNulProperties
     * @return array<\Ampersand\Interfacing\Resource>
     */
    final public static function addSubElements(
        ElementInterface $parent,
        array $propertyDTOs,
        Model $model,
        bool $skipMaxNulProperties = true,
    ): array {
        $subelements = ResourceList::makeFromInterface($parent->getId(), 'UpdateTree')->one($parent->getId())->list('children');

        $newElementResources = [];
        foreach ($propertyDTOs as $property) {
            // Skip properties with max multiplicity of 0
            if ($skipMaxNulProperties && $property->max === 0) {
                continue;
            }

            $newElementResources[] = $newElement = $subelements->post((object)$property->toUpdateTreeIfcData());

            // TODO: clean this up and add to Element class code
            $artefact = $model->getConcept('Artefact')->createNewAtom();
            $artefact->link($newElement, 'aboutElement[Artefact*Element]')->add();
            foreach ($property->metadata as $metadata) {
                $metadataAtom = $model->getConcept('Metadata')->createNewAtom();
                $artefact->link($metadataAtom, 'artefactMetadata[Artefact*Metadata]')->add();
                $metadataAtom->link($metadata->key, 'key[Metadata*MetaKey]')->add();
                $metadataAtom->link($metadata->value ?? '', 'value[Metadata*MetaValue]')->add();
            }
        }

        return $newElementResources;
    }
}
