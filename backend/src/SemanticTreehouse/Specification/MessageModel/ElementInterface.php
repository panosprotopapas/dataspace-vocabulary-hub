<?php

namespace SemanticTreehouse\Specification\MessageModel;

interface ElementInterface
{
    public function __toString(): string;

    public function getId(): string;

    public function getUri(): string;

    public function getNamespaceUri(): string;

    public function getNsPrefix(): string;

    /**
     * Returns qualified name of element as 'prefix:localname'
     * See: https://en.wikipedia.org/wiki/QName
     */
    public function getQualifiedName(): string;

    public function getName(): string;

    public function getLabel(): string;

    public function getMessageSpec(): MessageSpecification;

    public function getParentId(): ?string;

    public function getParentElement(): ?ElementInterface;

    /**
     * Specifies if this element is part of the final message specification
     * MUST return false if elements itself is marked NOT visible
     */
    public function isVisible(): bool;

    public function getPath(bool $addNsPrefixes = false): string;

    /**
     * List of all subelements that are part of the message spec, including attributes
     * List is empty in case of a leaf node.
     *
     * @param bool $orderBySeqNr specifies if the subelements must be ordered by sequence number
     * @param bool $includeAttributes specifies if subelements flagged as 'attribute' must be included
     * @param bool $includeInvisible specifies if subelements that are marked 'not visible' must be included
     * @param bool $strictOnDuplicateNames specficies if exception must be thrown when sub element list contains duplicate element names
     * @return \SemanticTreehouse\Specification\MessageModel\ElementInterface[]
     */
    public function getSubElements(
        bool $orderBySeqNr = false,
        bool $includeAttributes = true,
        bool $includeInvisible = false,
        bool $strictOnDuplicateNames = true,
    ): array;

    /**
     * List of all descendant sub elements (children, grandchildren, ..) including attributes
     *
     * @return \SemanticTreehouse\Specification\MessageModel\ElementInterface[]
     */
    public function getDescendants(): array;

    /**
     * List of subelements that are attributes
     *
     * @param bool $orderBySeqNr specifies if the attributes must be ordered by sequence number (e.g. to ensure consistent output in generated XML schemas)
     * @return \SemanticTreehouse\Specification\MessageModel\ElementInterface[]
     */
    public function getAttributes(bool $orderBySeqNr = false): array;

    public function hasSubElements(bool $includeAttributes = true): bool;

    public function addSubElement(ElementInterface $sub): void;

    /**
     * Specifies if this element is a leaf node or not
     *
     * Note! An element that has invisible sub elements is NOT considered a leaf node
     */
    public function isLeaf(): bool;

    public function getSeqNr(): int;

    public function getAllowAdditionalProperties(): bool;

    public function isAttribute(): bool;

    /**
     * Returns the minimum multiplicity of this element
     */
    public function getMinMultiplicity(): int;

    /**
     * Returns the maximum multiplicity of this element ór null if unbounded
     */
    public function getMaxMultiplicity(): ?int;

    public function getDefinition(): ?string;

    public function getType(): ElementTypeInterface;

    /**
     * URI of the property that semantically defines this element
     * e.g. 'https://schema.org/legalName'
     */
    public function getPropertyUri(): ?string;

    /**
     * URI of the class that semantically defines the element type
     * e.g. 'https://schema.org/Organization'
     */
    public function getClassUri(): string;

    /**
     * Elements that originate from json pointer store this pointer in relation to root schema.
     */
    public function getJsonPointer(): ?string;

    /**
     * Returns allowed values array for this element. Single element means fixed value. Empty array means no restriction on allowed values.
     */
    public function getAllowedValues(): array;

    /**
     * Returns explicitly specified examples by user.
     * @return string[]
     */
    public function getExplicitExampleValues(): array;

    /**
     * Generates an example value based on available example values, restrictions and datatypes.
     */
    public function getExampleValue(): mixed;

    /**
     * Returns notes on how to use this element for users of the spec.
     * @return string[]
     */
    public function getUsageNotes(): array;

    /**
     * Returns textual-form restriction notes, not automated or machine-checkable.
     * @return string[]
     */
    public function getRestrictionNotes(): array;

    public function isEqualTo(ElementInterface $otherElement): bool;

    /**
     * Naive implementation of broader element definition:
     * - If this element and other element are the same --> true
     * - If this element has more sub elements than other --> true
     * - If this element has less sub elements than other --> false
     * - If same number of sub elements:
     *   - If a certain sub element of this has a more strict multiplicity than other --> false
     * - Else (arbitrarily) --> true
     */
    public function isBroaderThan(ElementInterface $otherElement): bool;

    public function copyFrom(ElementInterface $otherElement, bool $copySubElements = true, bool $copySubElementsRecursive = true): void;
}
