<?php

namespace SemanticTreehouse\Specification\MessageModel;

use SemanticTreehouse\Specification\ValueRestrictionSet;

interface ElementTypeInterface
{
    public function getId(): string;

    public function getNamespaceUri(): string;

    public function getName(): string;

    public function getUri(): string;

    public function isAnonymous(): bool;

    /**
     * Primitive types are defined as the built-in types of the XMLSchema specification; namespace 'http://www.w3.org/2001/XMLSchema'
     *
     * @param boolean $orSubclassOf specifies if the base datatype must be included in determining if it is a primitive type
     */
    public function isPrimitiveDatatype(bool $orSubclassOf): bool;

    public function getBaseDatatypeUri(): ?string;

    public function getXmlDatatypeName(): ?string;

    public function getXmlDatatypeUri(): ?string;

    /**
     * Returns true if the element type has value restrictions
     * Not looking at cardinality constraints
     */
    public function hasRestrictions(): bool;

    public function getRestrictionSet(): ValueRestrictionSet;

    /**
     * Naive implementation of broader type definition:
     * - If types are the same --> true
     * - If this type has restrictions and other type not --> false
     * - If this type has no restrictions and other type has --> true
     * - Else throw UnsupportedException that we cannot determine if type is broader
     * @throws \SemanticTreehouse\Exception\UnsupportedException
     */
    public function isBroaderThan(ElementTypeInterface $otherType): bool;

    public function isEqualTo(ElementTypeInterface $otherType): bool;
}
