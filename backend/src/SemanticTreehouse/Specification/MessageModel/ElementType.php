<?php

namespace SemanticTreehouse\Specification\MessageModel;

use SemanticTreehouse\Specification\MessageModel\ElementTypeInterface;
use SemanticTreehouse\Specification\NamespaceMap;
use SemanticTreehouse\Specification\ValueRestrictionSet;
use SemanticTreehouse\Exception\UnsupportedException;
use Ramsey\Uuid\Uuid;

class ElementType implements ElementTypeInterface
{
    /**
     * Element type identifier
     */
    protected string $id;

    /**
     * Namespace URI of this element type
     */
    protected string $namespaceUri;

    /**
     * Element type name
     */
    protected string $name;

    protected ValueRestrictionSet $restrictionSet;

    /**
     * Optional, URI of the base datatype of the class for this element type, eg. XML string.
     */
    protected ?string $baseDatatypeUri = null;

    /**
     * Empty array means that there are NO value restrictions that apply
     */
    public array $allowedValues = [];

    public function __construct(string $id, string $name, string $namespaceUri, ?string $baseDatatypeUri)
    {
        $this->id = $id;
        $this->name = $name;
        $this->namespaceUri = $namespaceUri;
        $this->restrictionSet = new ValueRestrictionSet();
        $this->baseDatatypeUri = $baseDatatypeUri;
    }

    public static function fromClassURI(string $classURI, ?string $baseDatatypeUri): ElementType
    {
        $name = NamespaceMap::getLocalName($classURI);
        $namespace = NamespaceMap::getNamespaceUri($classURI) ?? '';
        return new self($classURI, $name, $namespace, $baseDatatypeUri);
    }

    public static function makeAnonymousType(): ElementType
    {
        return new self(Uuid::uuid4()->toString(), '', '', null);
    }

    public function __toString(): string
    {
        return "{$this->id}[ElementType]";
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getNamespaceUri(): string
    {
        return $this->namespaceUri;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function getUri(): string
    {
        return $this->namespaceUri . $this->name;
    }

    public function isAnonymous(): bool
    {
        return empty($this->name);
    }

    public function getBaseDatatypeUri(): ?string
    {
        return $this->baseDatatypeUri;
    }

    public function getXmlDatatypeName(): ?string
    {
        if (in_array($this->namespaceUri, ['http://www.w3.org/2001/XMLSchema', 'http://www.w3.org/2001/XMLSchema#'])) {
            return $this->name;
        }
        if (str_starts_with($this->baseDatatypeUri, 'http://www.w3.org/2001/XMLSchema')) {
            return NamespaceMap::getLocalName($this->baseDatatypeUri); // @phan-suppress-current-line PhanTypeMismatchArgumentNullable
        }
        return null;
    }

    public function getXmlDatatypeUri(): ?string
    {
        if (in_array($this->namespaceUri, ['http://www.w3.org/2001/XMLSchema', 'http://www.w3.org/2001/XMLSchema#'])) {
            return $this->getUri();
        }
        if (str_starts_with($this->baseDatatypeUri, 'http://www.w3.org/2001/XMLSchema')) {
            return $this->baseDatatypeUri; // @phan-suppress-current-line PhanTypeMismatchArgumentNullableInternal
        }
        return null;
    }

    public function isPrimitiveDatatype(bool $orSubclassOf): bool
    {
        // The check includes base datatype if any.
        if (in_array($this->namespaceUri, ['http://www.w3.org/2001/XMLSchema', 'http://www.w3.org/2001/XMLSchema#'])) {
            return true;
        }
        if ($orSubclassOf === true && str_starts_with($this->baseDatatypeUri, 'http://www.w3.org/2001/XMLSchema')) {
            return true;
        }
        return false;
    }

    public function hasRestrictions(): bool
    {
        return $this->restrictionSet->hasRestrictions()
            || ($this->getUri() !== $this->baseDatatypeUri
                && $this->baseDatatypeUri !== null
            );
    }

    public function getRestrictionSet(): ValueRestrictionSet
    {
        return $this->restrictionSet;
    }

    public function isBroaderThan(ElementTypeInterface $otherType): bool
    {
        // Elements are the same
        if ($this->isEqualTo($otherType)) {
            return true;
        }

        // One has restrictions, the other not
        if ($this->hasRestrictions() && !$otherType->hasRestrictions()) {
            return false;
        }
        if (!$this->hasRestrictions() && $otherType->hasRestrictions()) {
            return true;
        }

        // TODO incorporate base data type.
        throw new UnsupportedException("Unsupported situation: two or more types definitions for '{$this->getId()}' that have different (value) restrictions");
    }

    public function isEqualTo(ElementTypeInterface $otherType): bool
    {
        // Same php objects
        if ($this === $otherType) {
            return true;
        }

        // Type identifiers must be the same
        if ($this->getId() !== $otherType->getId()) {
            return false;
        }

        // Base datatype must be the same
        if ($this->baseDatatypeUri !== $otherType->getBaseDatatypeUri()) {
            return false;
        }

        // If no restrictions defined -> types are the same
        if (!$this->hasRestrictions() && !$otherType->hasRestrictions()) {
            return true;
        }

        // Else all restrictions must be the same
        return ValueRestrictionSet::isEqual($this->getRestrictionSet(), $otherType->getRestrictionSet());
    }
}
