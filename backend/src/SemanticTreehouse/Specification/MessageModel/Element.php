<?php

namespace SemanticTreehouse\Specification\MessageModel;

use DateTimeImmutable;
use Ampersand\Core\Atom;
use Ampersand\Core\Concept;
use Ampersand\Interfacing\Resource;
use Ampersand\Model;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\ElementTypeInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\ServerErrorException;
use SemanticTreehouse\Exception\NotFoundException;
use SemanticTreehouse\Specification\NamespaceMap;

use function SemanticTreehouse\Utils\checkForDuplicateNames;

class Element extends Atom implements ElementInterface
{
    /**
     * Reference to the message this element is part of
     */
    protected MessageSpecification $message;

    /**
     * Element identifier, unique within the context of Semantic Treehouse
     */
    protected string $id;

    /**
     * Element name
     */
    protected string $name;

    /**
     * Element label
     */
    protected string $label;

    /**
     * Namespace URI
     */
    protected string $namespaceUri;

    /**
     * Element definition
     */
    protected ?string $definition;

    /**
     * Element type
     */
    protected ElementTypeInterface $type;

    /**
     * Identifier of parent element
     */
    protected ?string $parentId = null;

    /**
     * Specifies if element is marked visible (i.e. being part of the message specification)
     */
    protected bool $isVisible = true;

    /**
     * In the jsonschema/xsd export, are additional properties allowed under this element
     */
    protected bool $allowAdditionalProperties = false;

    /**
     * The path (XPath) of this element
     */
    protected string $path;

    /**
     * The path (XPath) without namespace prefixes
     */
    protected string $pathWithoutNs;

    /**
     * List of all subelements (including attributes)
     *
     * @var \SemanticTreehouse\Specification\MessageModel\Element[]
     */
    protected array $subElements = [];

    /**
     * Minimum multiplicity of this element
     * String representing the minimum multiplicity, e.g. '0', '1', etc
     */
    protected string $multMin = '0';

    /**
     * Maximum multiplicity of this element
     * String representing the maximum multiplicity, e.g. '1', '2' or 'n' (for unbounded)
     */
    protected string $multMax = 'n';

    /**
     * Sequence number of this element in the context of its parent element
     */
    protected int $seqNr = 0;

    /**
     * Specificies if this element is an XML attribute
     */
    protected bool $isAttribute = false;

    /**
     * @var string[]
     */
    protected array $exampleValues = [];

    /**
     * @var string[]
     */
    protected array $usageNotes = [];

    /**
     * @var string[]
     */
    protected array $restrictionNotes = [];

    /**
     * URI of the property that semantically defines this element
     * e.g. 'https://schema.org/legalName'
     */
    protected ?string $propertyUri;

    /**
     * URI of the class that semantically defines the element type
     * e.g. 'https://schema.org/Organization'
     */
    protected ?string $classUri;

    /**
     * Pointer to the element origin relative to the root schema
     * e.g. 'https://schema.org/Organization'
     */
    protected ?string $jsonPointer;

    /**
     * Keep link with Ampersand resource from which this element is instantiated
     * Allows to lazy load data (only query database when needed)
     */
    protected ?Resource $elmData = null;

    protected function __construct(string $id, string $name, string $namespaceUri, Concept $concept)
    {
        $this->id = $id;
        $this->name = $name;
        $this->namespaceUri = $namespaceUri;

        parent::__construct($this->id, $concept);
    }

    /**
     * NOTE! Be careful with using this static method to construct elements, because
     * it won't provided any data about it. This is only used as helper method to create
     * new tree structures recursively
     */
    public static function fromId(string $id, Model $model, ?MessageSpecification $setMessage = null): self
    {
        $element = new self(
            $id,
            '',
            '',
            $model->getConcept('Element'),
        );

        if (!$element->exists()) {
            throw new NotFoundException("Element '{$element->getId()}' not found");
        }

        if (!is_null($setMessage)) {
            $element->message = $setMessage;
        }

        return $element;
    }

    public static function fromAmpersandInterface(MessageSpecification $message, Resource $elmData): self
    {
        $element = new self(
            $elmData->getId(),
            $elmData->mandatoryValue('name'),
            $elmData->mandatoryValue('namespace'),
            $elmData->concept,
        );

        $element->elmData = $elmData;

        // Set other element properties
        $element->label = $elmData->mandatoryValue('label');
        $element->parentId = $elmData->value('parent');
        $element->isVisible = $elmData->isset('isVisible');
        $element->definition = $elmData->value('definition');
        $element->multMin = $elmData->mandatoryValue('min');
        $element->multMax = $elmData->mandatoryValue('max');

        $element->seqNr = (int) $elmData->value('seqNr');
        $element->isAttribute = $elmData->isset('isAttribute');
        $element->propertyUri = $elmData->value('propertyUri');
        $element->classUri = $elmData->value('classUri');
        $element->jsonPointer = $elmData->value('jsonPointer');
        $element->allowAdditionalProperties = $elmData->isset('allowAdditionalProperties');

        // Set type
        if (!is_null($classUri = $element->classUri)) {
            $element->type = $type = ElementType::fromClassURI($classUri, $elmData->value('baseDatatypeUri'));
        } else {
            $element->type = $type = ElementType::makeAnonymousType();
        }

        // Set constraints
        $restrictionSet = $type->getRestrictionSet();
        $restrictionSet->minInclusive   = $elmData->isset('minInclusive')   ? (float) $elmData->value('minInclusive')   : null;
        $restrictionSet->maxInclusive   = $elmData->isset('maxInclusive')   ? (float) $elmData->value('maxInclusive')   : null;
        $restrictionSet->minExclusive   = $elmData->isset('minExclusive')   ? (float) $elmData->value('minExclusive')   : null;
        $restrictionSet->maxExclusive   = $elmData->isset('maxExclusive')   ? (float) $elmData->value('maxExclusive')   : null;
        $restrictionSet->totalDigits    = $elmData->isset('totalDigits')    ? (int) $elmData->value('totalDigits')      : null;
        $restrictionSet->fractionDigits = $elmData->isset('fractionDigits') ? (int) $elmData->value('fractionDigits')   : null;
        $restrictionSet->minLength      = $elmData->isset('minLength')      ? (int) $elmData->value('minLength')        : null;
        $restrictionSet->maxLength      = $elmData->isset('maxLength')      ? (int) $elmData->value('maxLength')        : null;
        $restrictionSet->length         = $elmData->isset('exactLength')    ? (int) $elmData->value('exactLength')      : null;
        $restrictionSet->pattern        = $elmData->isset('textPattern')    ? $elmData->value('textPattern')            : null;
        $restrictionSet->fixedValue     = $elmData->isset('fixedValue')     ? $elmData->value('fixedValue')             : null;
        $restrictionSet->allowedValues  = $elmData->values('allowedValues');

        $element->message = $message;

        return $element;
    }

    public function __toString(): string
    {
        return "{$this->id}[Element]";
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getUri(): string
    {
        return NamespaceMap::makeUri($this->namespaceUri, $this->name);
    }

    public function getNamespaceUri(): string
    {
        return $this->namespaceUri;
    }

    public function getNsPrefix(): string
    {
        return $this->message->getNamespaces()->getPrefix($this->namespaceUri);
    }

    /**
     * Returns qualified name of element as 'prefix:localname'
     * See: https://en.wikipedia.org/wiki/QName
     */
    public function getQualifiedName(): string
    {
        return "{$this->getNsPrefix()}:{$this->name}";
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function getLabel(): string
    {
        return $this->label;
    }

    /**************************************************************************
     * ELEMENT SEMANTICS & TYPING
     *************************************************************************/
    public function getDefinition(): ?string
    {
        return $this->definition;
    }

    public function getType(): ElementTypeInterface
    {
        return $this->type;
    }

    public function isAttribute(): bool
    {
        return $this->isAttribute;
    }

    public function getPropertyUri(): ?string
    {
        return $this->propertyUri;
    }

    public function getClassUri(): string
    {
        return $this->classUri ?? 'owl:Thing';
    }

    public function getJsonPointer(): ?string
    {
        return $this->jsonPointer;
    }


    /**************************************************************************
     * TREE STRUCTURE
     *************************************************************************/

    public function getMessageSpec(): MessageSpecification
    {
        return $this->message;
    }

    public function getParentId(): ?string
    {
        return $this->parentId;
    }

    public function getParentElement(): ?ElementInterface
    {
        return is_null($this->parentId) ? null : $this->message->getElement($this->parentId);
    }

    public function isVisible(): bool
    {
        return $this->isVisible;
    }

    public function getPath(bool $addNsPrefixes = false): string
    {
        if ($addNsPrefixes) {
            return isset($this->path) ? $this->path : $this->path = str_replace(' ', '', $this->elmData->one('path')->getLabel());
        } else {
            return isset($this->pathWithoutNs) ? $this->pathWithoutNs : $this->pathWithoutNs = $this->elmData->one('pathWithoutNs')->getLabel();
        }
    }

    public function createSubElement(string $name, string $label): Element
    {
        $newSubElement = $this->concept->createNewAtom()->add();

        // Set mandatory properties (i.e. TOT relations)
        $newSubElement->link($name, 'elmName[Element*Name]')->add();
        $newSubElement->link($label, 'elmLabel[Element*Name]')->add();
        $newSubElement->link($this->message->getId(), 'elmIsPartOf[Element*Message]')->add();

        // Link to parent
        $this->link(tgtAtom: $newSubElement, relation: 'elmIsSubOf[Element*Element]', isFlipped: true)->add();

        return self::fromId($newSubElement->getId(), $this->concept->getApp()->getModel(), $this->message);
    }

    public function addSubElement(ElementInterface $sub): void
    {
        // Check if subelement has this element specified as its parent
        if ($sub->getParentId() != $this->id) {
            throw new BadRequestException("Trying to add {$sub} as subelement to {$this}, but parent id {$sub->getParentId()} does not match {$this->id}");
        }

        // Only add sub element when not yet in list
        if (!in_array($sub, $this->subElements, true)) {
            $this->subElements[] = $sub;
        }
    }

    /**
     * @return \SemanticTreehouse\Specification\MessageModel\Element[]
     */
    public function getSubElements(
        bool $orderBySeqNr = false,
        bool $includeAttributes = true,
        bool $includeInvisible = false,
        bool $strictOnDuplicateNames = true,
    ): array {
        if ($includeAttributes) {
            // Shallow copy array (needed for sorting)
            $subElements = $this->subElements;
        } else {
            // Filter out attributes
            $subElements = array_filter($this->subElements, function (ElementInterface $subElement) {
                return !$subElement->isAttribute();
            });
        }

        // Filter out invisible sub elements
        if (!$includeInvisible) {
            $subElements = array_filter($subElements, function (ElementInterface $subElement) {
                return $subElement->isVisible();
            });
        }

        // Check for duplicate element names
        if ($strictOnDuplicateNames) {
            $duplicates = checkForDuplicateNames($subElements);
            if (!empty($duplicates)) {
                throw new BadRequestException(
                    "Duplicate names for sub elements. Please consider renaming:\n - '"
                        . implode(
                            "'\n - '",
                            array_map(fn(ElementInterface $elm) => $elm->getPath(), $duplicates)
                        )
                        . "'"
                );
            }
        }

        if ($orderBySeqNr) {
            // Sort
            $success = usort($subElements, function (ElementInterface $a, ElementInterface $b) {
                return $a->getSeqNr() <=> $b->getSeqNr();
            });

            if (!$success) {
                throw new ServerErrorException("Error while sorting subelements for Element '{$this}'");
            }
        }

        return $subElements;
    }

    public function getDescendants(): array
    {
        // Call getSubElements() method because we want to filter out invisible elements
        $subElements = $this->getSubElements(
            orderBySeqNr: false,
            includeAttributes: true,
            includeInvisible: false
        );

        return array_merge($subElements, ...array_map(function (ElementInterface $sub) {
            return $sub->getDescendants();
        }, $subElements));
    }

    /**
     * @return \SemanticTreehouse\Specification\MessageModel\Element[]
     */
    public function getAttributes(bool $orderBySeqNr = false): array
    {
        return array_filter($this->getSubElements($orderBySeqNr), function (ElementInterface $subelement) {
            return $subelement->isAttribute();
        });
    }

    public function hasSubElements(bool $includeAttributes = true): bool
    {
        return !empty($this->getSubElements(false, $includeAttributes, false));
    }

    public function isLeaf(): bool
    {
        // Include invisible sub elements when determining is this element is a leaf or not
        // An element that has invisible sub elements is NOT considered a leaf node
        return empty($this->getSubElements(false, true, true));
    }

    public function getSeqNr(): int
    {
        return $this->seqNr;
    }

    public function getAllowAdditionalProperties(): bool
    {
        return $this->allowAdditionalProperties;
    }

    /**************************************************************************
     * CONSTRAINTS
     *************************************************************************/

    public function getMinMultiplicity(): int
    {
        return (int) $this->multMin;
    }

    public function getMaxMultiplicity(): ?int
    {
        if ($this->multMax === 'n') {
            return null;
        } else {
            return (int) $this->multMax;
        }
    }

    /**
     * Returns fixed value wrapped in an array, or if fixed value is null then the allowed values array.
     */
    public function getAllowedValues(): array
    {
        $restrictionSet = $this->getType()->getRestrictionSet();
        // Use fixed value if specified otherwise allowed values array.
        return ($restrictionSet->fixedValue !== null)
            ? [$restrictionSet->fixedValue] :
            $restrictionSet->allowedValues;
    }

    public function getRestrictionNotes(): array
    {
        return $this->restrictionNotes = $this->elmData->values('restriction');
    }

    /**************************************************************************
     * OTHER
     *************************************************************************/

    public function getExplicitExampleValues(): array
    {
        return $this->exampleValues = $this->elmData->values('exampleValue');
    }

    public function getExampleValue(): mixed
    {
        $type = $this->getType();
        $restrictionSet = $type->getRestrictionSet();

        // Use fixed value as example value if specified
        if (!is_null($fixedValue = $restrictionSet->getTrimmedFixedValue())) {
            return $fixedValue;
        }

        // Use first example value if there are any specified
        if (!empty($this->getExplicitExampleValues())) {
            return $this->getExplicitExampleValues()[0];
        }

        // Use trimmed allowed values
        // class individuals picked up as allowed values are wrapped with angled brackets
        if (!empty($allowedValues = $restrictionSet->getTrimmedAllowedValues())) {
            return $allowedValues[0];
        }

        static $datetime = new DateTimeImmutable('now');

        // Otherwise, return default example values based on element datatype
        // Order based on https://www.w3.org/TR/xmlschema11-2/type-hierarchy-201104.svg
        // No value provided for xs:anyComplexType, so returns null.
        switch ($type->getXmlDatatypeName()) {
            case 'anyType':
            case 'anySimpleType':
            case 'anyAtomicType':
            case 'QName':
            case 'anyURI':
                return 'https://example.org/path#obj1234';
            case 'base64Binary':
                return base64_encode('some text here');
            case 'boolean':
                return true;
            case 'date':
                return $datetime->format('Y-m-d');
            case 'dateTime':
            case 'dateTimeStamp':
                return $datetime->format('c');
            case 'decimal':
                return 3.1;
            case 'integer':
            case 'long':
            case 'int':
            case 'short':
            case 'byte':
            case 'nonNegativeInteger':
            case 'unsignedLong':
            case 'unsignedInt':
            case 'unsignedShort':
            case 'unsignedByte':
                return max($restrictionSet->minInclusive, $restrictionSet->minExclusive + 1, 0) ?? 0;
            case 'positiveInteger':
                return max($restrictionSet->minInclusive, $restrictionSet->minExclusive + 1, 1) ?? 1;
            case 'nonPositiveInteger':
            case 'negativeInteger':
                return min($restrictionSet->maxExclusive - 1, $restrictionSet->maxInclusive, -1) ?? -1;
            case 'double':
                return $restrictionSet->minInclusive ?? $restrictionSet->maxInclusive ?? 1.0;
            case 'float':
                return $restrictionSet->minInclusive ?? $restrictionSet->maxInclusive ?? 1.0;
            case 'duration':
                return 'P12DT1H23M';
            case 'dayTimeDuration':
                return 'P14DT3H4M';
            case 'yearMonthDuration':
                return 'P7Y15M';
            case 'gDay':
                return $datetime->format('---d');
            case 'gMonth':
                return $datetime->format('--m');
            case 'gMonthDay':
                return $datetime->format('--m-d');
            case 'gYear':
                return $datetime->format('Y');
            case 'gYearMonth':
                return $datetime->format('Y-m');
            case 'hexBinary':
                return dechex(1000);
            case 'NOTATION':
                return 'abc123';
            case 'string':
                $theLength = $restrictionSet->length ?? $restrictionSet->minLength ?? min($restrictionSet->maxLength ?? 12, 12);
                $randString = substr(md5((string) mt_rand()), 0, $theLength);
                if ($theLength > 3) {
                    // Place space halfway to indicate this is allowed.
                    $randString[intdiv($theLength, 2)] = ' ';
                }
                return $randString;
            case 'normalizedString':
            case 'token':
                $theLength = $restrictionSet->length ?? $restrictionSet->minLength ?? min($restrictionSet->maxLength ?? 12, 12);
                $randString = substr(md5((string) mt_rand()), 0, $theLength);
                return $randString;
            case 'language':
                return 'en-US';
            case 'Name':
            case 'NCName':
            case 'ENTITY':
            case 'ID':
            case 'IDREF':
                return 'e100024';
            case 'NMTOKEN':
                return 'example-0129';
            case 'time':
                return $datetime->format('H:i:sp');
            case 'ENTITIES':
            case 'IDREFS':
                return 'e1000123 e8000132';
            case 'NMTOKENS':
                return 'example-0129 example-12388:1';
            default:
                return null; // no example value available
        }
    }

    public function getUsageNotes(): array
    {
        return $this->usageNotes = $this->elmData->values('usageNote');
    }

    public function isEqualTo(ElementInterface $otherElement): bool
    {
        // Same php objects
        if ($this === $otherElement) {
            return true;
        }

        // Types must be the same
        if (!$this->getType()->isEqualTo($otherElement->getType())) {
            return false;
        }

        // Number of sub elements and attributes must be the same
        $subs1 = $this->getSubElements(true);
        $subs2 = $otherElement->getSubElements(true);

        if (count($subs1) !== count($subs2)) {
            return false;
        }

        // Create an array with bools specifying which sub elements are equal
        $subsEqual = array_map(function (ElementInterface $subA, ElementInterface $subB) {
            // Name must be the same
            if ($subA->getName() !== $subB->getName()) {
                return false;
            }

            // Min multiplicity must be the same
            if ($subA->getMinMultiplicity() !== $subB->getMinMultiplicity()) {
                return false;
            }

            // Max multiplicity must be the same
            if ($subA->getMaxMultiplicity() !== $subB->getMaxMultiplicity()) {
                return false;
            }

            // Types must be the same
            if (!$subA->getType()->isEqualTo($subB->getType())) {
                return false;
            }

            return true;
        }, $subs1, $subs2);

        // All sub elements must be equal, false otherwise
        if (in_array(false, $subsEqual, true)) {
            return false;
        }

        // Else the elements are equal
        return true;
    }

    public function isBroaderThan(ElementInterface $otherElement): bool
    {
        // Elements are the same
        if ($this->isEqualTo($otherElement)) {
            return true;
        }

        $subsA = $this->getSubElements(true);
        $subsB = $otherElement->getSubElements(true);

        if (count($subsA) > count($subsB)) {
            return true;
        }

        if (count($subsA) < count($subsB)) {
            return false;
        }

        foreach ($subsA as $key => $subA) {
            $subB = $subsB[$key];

            if ($subA->getName() !== $subB->getName()) {
                // elements don't match (something wrong with order of subelements??)
                // continue to next sub element
                continue;
            }

            // Look at min multiplicity
            $minCompare = self::compareMultiplicity($subA->getMinMultiplicity(), $subB->getMinMultiplicity());
            switch ($minCompare) {
                case -1:
                    return true;
                case 1:
                    return false;
                case 0:
                    break;
                default:
                    throw new ServerErrorException("Unsupported/unexpected multiplicity comparison output");
            }

            // Look at max multiplicity
            $maxCompare = self::compareMultiplicity($subA->getMaxMultiplicity(), $subB->getMaxMultiplicity());
            switch ($maxCompare) {
                case -1:
                    return false;
                case 1:
                    return true;
                case 0:
                    break;
                default:
                    throw new ServerErrorException("Unsupported/unexpected multiplicity comparison output");
            }
        }

        // Else return true arbitrarily
        return true;
    }

    protected static function compareMultiplicity(?int $multA, ?int $multB): int
    {
        // Same
        if ($multA === $multB) {
            return 0;
        }

        // null (i.e. unbounded) is greater than any number
        if ($multA === null && $multB !== null) {
            return 1;
        }

        // any number is smaller than null (i.e. unbounded)
        if ($multA !== null && $multB === null) {
            return -1;
        }

        return $multA <=> $multB;
    }

    public function setPredecessor(ElementInterface $predecessor, bool $doCopy = false): void
    {
        $this->link($predecessor->getId(), 'elmHasPred[Element*Element]')->add();

        if ($doCopy) {
            // To copy data from the predecessor element we use the functionality as provided by the
            // exec-engine rule 'Copy data from predecessor'. Therefore we unset the relation cpFromPredProcessed
            $this->link($this, 'cpFromPredProcessed[Element*Element]')->delete();
        }
    }

    /**
     * This function relies on the 'Copy data from predecessor' exec engine rule and currently only supports
     * predecessor copy. TODO: we can refactor so that any element can be copied from any other element, i.e.
     * without it having a predecessor relation
     */
    public function copyFrom(ElementInterface $otherElement, bool $copySubElements = true, bool $copySubElementsRecursive = true): void
    {
        // 1. Set predecessor and let exec-engine copy the data
        $this->setPredecessor($otherElement, true);

        if ($copySubElements) {
            // Check if there are no existing sub elements; otherwise throw exception
            if ($this->hasSubElements(includeAttributes: true)) {
                throw new BadRequestException("Element {$this->getPath()} already has sub elements. You need to remove those first");
            }

            // 2. For each sub element of $otherElement, add a new sub element to $this
            foreach ($otherElement->getSubElements(includeInvisible: true) as $otherSub) {
                $newSub = $this->createSubElement($otherSub->getName(), $otherSub->getLabel());
                
                // 3. Call the copyFrom method for the new sub element
                $newSub->copyFrom(
                    otherElement: $otherSub,
                    copySubElements: $copySubElementsRecursive, // yes this param is correct!
                    copySubElementsRecursive: $copySubElementsRecursive,
                );
            }
        }
    }
}
