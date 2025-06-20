<?php

namespace SemanticTreehouse\FIT\XML;

use DOMDocument;
use DOMElement;
use SemanticTreehouse\Specification\MessageModel\ElementInterface;
use SemanticTreehouse\Specification\MessageModel\ElementTypeInterface;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use SemanticTreehouse\Specification\NamespaceMap;
use SemanticTreehouse\Exception\ServerErrorException;

/**
 * NOTE! When creating new DOMElement nodes, we first append it to the DOM tree before
 * appending any other subelements. This is to prevent namespace re-declaration on every
 * element in the DOM tree.
 * See also: https://stackoverflow.com/questions/52904553/duplicate-xml-namespace-declarations-php-domdocument
 */

/**
 * XML Schema (XSD) according to v1.0 specification
 * http://www.w3.org/2001/XMLSchema
 */
class SchemaGenerator
{
    protected const XS_NS = 'http://www.w3.org/2001/XMLSchema';
    protected const STH_NAMESPACE = 'https://ns.semantic-treehouse.nl/message#';
    public const ARRAY_WRAPPER_POSTFIX = 'Wrapper';

    protected DOMDocument $document;

    /**
     * List of element (type)s for which a global complexType will be defined
     * Key of array is type URI
     * @var array<string, \SemanticTreehouse\Specification\MessageModel\ElementInterface>
     */
    protected array $availableGlobalComplexTypes = [];

    /**
     * @var array<string, \SemanticTreehouse\Specification\MessageModel\ElementTypeInterface>
     */
    protected array $availableGlobalSimpleTypes = [];

    protected function __construct(protected NamespaceMap $nsMap)
    {
        // First parameter sets the the XML version!
        // This is something different than the XSD version. XSD version is NOT specified explicit in XSD v1.0 schema's
        $this->document = new DOMDocument('1.0', 'UTF-8');

        // Make sure that XML schema namespace is defined in namespace map
        if (!$this->nsMap->hasNamespace(self::XS_NS)) {
            $this->nsMap->addNamespace(uri: self::XS_NS, prefix: 'xs', fixPrefix: true);
        }

        if (!$this->nsMap->hasNamespace(self::STH_NAMESPACE)) {
            $this->nsMap->addNamespace(uri: self::STH_NAMESPACE, prefix: 'sth', fixPrefix: true);
        }
    }

    public static function fromMessageSpecification(MessageSpecification $msgSpec, string $style): DOMDocument
    {
        $generator = new self($msgSpec->getNamespaces());

        $schemaNode = $generator->appendSchemaNode();

        /**
         * Add targetNamespace. This is something different than default 'xmlns'
         * The default xmlns (without prefix) declaration is not needed here in the generator,
         * because all XML elements we use are in the XS or STH namespace. Those are added with a prefix in the constructor
         * To understand the difference between these two, read: https://stackoverflow.com/questions/18475865/targetnamespace-and-xmlns
         * Also read related STH issue #758
         */
        $schemaNode->setAttribute('targetNamespace', $msgSpec->defaultNamespace);
        $schemaNode->setAttributeNS('http://www.w3.org/2000/xmlns/', "xmlns:" . $generator->nsMap->getPrefix(self::STH_NAMESPACE), self::STH_NAMESPACE);

        if ($style === 'blind') {
            $generator->availableGlobalComplexTypes = $msgSpec->getGlobalComplexTypes();
            $generator->availableGlobalSimpleTypes = $msgSpec->getGlobalSimpleTypes();
        }
        
        // Add root element
        $schemaNode->appendChild($generator->document->createComment('===== Root element definition ====='));
        $generator->appendGlobalElement($schemaNode, $msgSpec->getRootElement());

        if ($style === 'blind') {
            // Add complex types
            $schemaNode->appendChild($generator->document->createComment('===== ComplexType definitions ====='));
            foreach ($generator->availableGlobalComplexTypes as $typeUri => $element) {
                $generator->appendGlobalComplexType($schemaNode, $element);
            }

            // Add simple types
            $schemaNode->appendChild($generator->document->createComment('===== SimpleType definitions ====='));
            foreach ($generator->availableGlobalSimpleTypes as $typeUri => $type) {
                $generator->appendGlobalSimpleType($schemaNode, $type);
            }
        }

        // Add namespace prefixes
        foreach ($generator->nsMap as $prefix => $uri) {
            // In XSDs it is not usual for namespace uris to end with a '/' or '#'
            // e.g. the namespace of XML schema itself is 'http://www.w3.org/2001/XMLSchema' not 'http://www.w3.org/2001/XMLSchema#'
            // while in ontology specifications it is with a trailing '#'.
            // Therefore, here we strip the trailing '/' or '#'
            $uri = rtrim($uri, '/#');
            $schemaNode->setAttribute("xmlns:{$prefix}", $uri);
        }

        return $generator->document;
    }
    protected function appendSchemaNode(): DOMElement
    {
        $node = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':schema');
        $this->document->appendChild($node);
        $node->setAttribute('elementFormDefault', 'qualified');
        $node->setAttribute('attributeFormDefault', 'unqualified');

        return $node;
    }

    protected function appendGlobalElement(DOMElement $parent, ElementInterface $element): DOMElement
    {
        // Check if namespace of the element matches the default namespace of the schema
        $elementNamespace = $element->getNamespaceUri();
        $defaultNamespace = $element->getMessageSpec()->defaultNamespace;
        if ($elementNamespace !== $defaultNamespace) {
            throw new ServerErrorException("Namespace of global element '{$elementNamespace}:{$element->getName()}' does not match default schema namespace '{$defaultNamespace}'");
        }

        /**
         * In XML documents there can only be one root element
         * Therefore, setting the maxOccurs attribute for top level elements is prohibited in XSDs, the default is 1
         * To support root elements from STH message model that have a multiplicity greater than 1,
         * we need to wrap the element in order for the element to occurs multiple times in an XML document.
         */
        $multMax = $element->getMaxMultiplicity();
        if (is_null($multMax) || $multMax > 1) {
            return $this->appendArrayWrapElement($parent, $element);
        } else {
            return $this->appendElement($parent, $element);
        }
    }

    protected function appendGlobalComplexType(DOMElement $parent, ElementInterface $element): DOMElement
    {
        $node = $this->appendLocalComplexType($parent, $element);

        $type = $element->getType();
        // Global types are defined in the targetNamespace of the XSD
        // Don't put prefix before name!! That is not valid in XSD.
        $node->setAttribute('name', $type->getName());

        return $node;
    }

    protected function appendGlobalSimpleType(DOMElement $parent, ElementTypeInterface $type): DOMElement
    {
        $node = $this->appendLocalSimpleType($parent, $type);

        // Global types are defined in the targetNamespace of the XSD
        // Don't put prefix before name!! That is not valid in XSD.
        $node->setAttribute('name', $type->getName());

        return $node;
    }

    protected function appendArrayWrapElement(DOMElement $parent, ElementInterface $element): DOMElement
    {
        $node = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':element');
        $node->setAttribute('name', $element->getName() . self::ARRAY_WRAPPER_POSTFIX);
        $parent->appendChild($node);

        $node->appendChild(
            $node->ownerDocument->createComment("This wrapper is added because XML documents don't allow multiple root elements and the root element definition has a maximum multiplicity greater than 1")
        );

        $complexType = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':complexType');
        $node->appendChild($complexType);

        $this->appendSequence(parent: $complexType, elements: [$element], allowAdditionalElements: false);

        return $node;
    }

    protected function appendElement(DOMElement $parent, ElementInterface $element): DOMElement
    {
        $min = $element->getMinMultiplicity();
        $max = $element->getMaxMultiplicity();
        $max = $max ?? 'unbounded'; // multiplicity null is represented in XSD with 'unbounded'

        $node = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':element');
        $parent->appendChild($node);
        $node->setAttribute('name', $element->getName());

        // Add minOccurs when other than 1, because 1 is the default for elements
        if ($min !== 1) {
            $node->setAttribute('minOccurs', (string) $min);
        }
        if ($max !== 1) {
            $node->setAttribute('maxOccurs', (string) $max);
        }

        // Add <xsd:annotation> child (e.g. including element defintion)
        $this->appendAnnotation($node, $element);

        $type = $element->getType();

        // IMPORTANT: In the code below we dertermine how to specify this element. The order of the if-clauses is important!
        // We use an early return pattern with the following logic:
        // 1a If type is available as global complex type -> add type attribute referring to that type
        // 1b If type is available as global complex type, but needs to be restricted -> add local complex restriction
        // 2  If no type is defined, but element has sub elements or attributes -> add local complex type
        // 3a If type is available as global simple type -> add type attribute referring to that type
        // 3b If type is available as global simple type, but needs to be restricted -> add local simple type
        // 4. If no type is defined, but element has restrictions -> add local simple type
        // 5. Add type attribute

        // 1. Element is of type global complexType
        if (array_key_exists($type->getId(), $this->availableGlobalComplexTypes)) {
            // 1a. If exactly the same as complexType
            if ($element->isEqualTo($this->availableGlobalComplexTypes[$type->getId()])) {
                // ComplexTypes are defined in the targetNamespace of the XSD
                $node->setAttribute('type', $type->getName());

            // 1b. Else create a local restriction based on that complexType
            } else {
                $complexType = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':complexType');
                $node->appendChild($complexType);
                $this->appendComplexContentRestriction($complexType, $element);
            }
            return $node;
        }

        // 2. Create and add local complex type for elements that have sub elements and/or attributes
        if ($element->hasSubElements()) {
            $this->appendLocalComplexType($node, $element);
            return $node;
        }

        // 3. Element is of type global simpleType
        if (array_key_exists($type->getId(), $this->availableGlobalSimpleTypes)) {
            // 3a. If exactly the same as simpleType (i.e. no local restriction)
            if ($type->isEqualTo($this->availableGlobalSimpleTypes[$type->getId()])) {
                // SimpleTypes are defined in the targetNamespace of the XSD
                $node->setAttribute('type', $type->getName());

            // 3b. Else create a local restriction
            } else {
                $this->appendLocalSimpleType($node, $type);
            }

            return $node;
        }

        // 4. Create and add local restriction type
        if ($type->hasRestrictions()) {
            $this->appendLocalSimpleType($node, $type);
            return $node;
        }

        // 5. Else add type attribute, e.g. <element name="" type="">
        $this->addTypeAttribute($node, $element);
        return $node;
    }

    protected function appendLocalComplexType(DOMElement $parent, ElementInterface $element): DOMElement
    {
        $node = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':complexType');
        $parent->appendChild($node);

        $nonAttributeSubElements = $element->getSubElements(true, false);

        // Make it a <xs:simpleContent> node when no non-attribute sub elements
        if (empty($nonAttributeSubElements)) {
            $this->appendSimpleContent($node, $element, $element->getType());

        // Add sequence (and attributes)
        } else {
            // Put subelements in a <xs:sequence>
            $this->appendSequence($node, $nonAttributeSubElements, $element->getAllowAdditionalProperties());

            // Add <xs:attribute> definitions
            $this->addAttributes($node, $element->getAttributes(true));
        }

        return $node;
    }

    /**
     * Appends <xs:complexContent> structure to $parent based on given $element data
     *
     * <xs:complexContent>
     *   <xs:restriction base="customer">
     *     <xs:sequence>
     *       <xs:element name="firstname" type="xs:string"/>
     *       <xs:element name="lastname" type="xs:string"/>
     *       <xs:element name="country" type="xs:string" fixed="Norway"/>
     *     </xs:sequence>
     *     <xs:attribute name="lang" type="xs:string"/>
     *     <xs:attribute name="att2" type="xs:string"/>
     *   </xs:restriction>
     * </xs:complexContent>
     *
     * @param DOMElement $parent
     * @param ElementInterface $element
     * @return DOMElement
     */
    protected function appendComplexContentRestriction(DOMElement $parent, ElementInterface $element): DOMElement
    {
        if ($element->getType()->isAnonymous()) {
            throw new ServerErrorException("Cannot create complexContent restriction for anonymous type for element '{$element->getPath()}'");
        }

        $complexContent = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':complexContent');
        $parent->appendChild($complexContent);

        $restriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':restriction');
        $complexContent->appendChild($restriction);

        // Set base type
        $type = $element->getType();
        $prefix = $this->nsMap->getPrefix($type->getNamespaceUri());
        $restriction->setAttribute('base', $prefix . ':' . $type->getName());

        // Add sequence when there are sub elements (that are not attributes)
        $subElements = $element->getSubElements(true, false);

        // If there are subelements add a sequence with the subelements
        if (!empty($subElements)) {
            $this->appendSequence($restriction, $subElements, $element->getAllowAdditionalProperties());
        }

        $this->addAttributes($restriction, $element->getAttributes(true));

        return $complexContent;
    }

    /**
     * Undocumented function
     *
     * @param DOMElement $parent
     * @param \SemanticTreehouse\Specification\MessageModel\ElementInterface[] $elements ordered by sequence number
     * @param bool $allowAdditionalElements
     * @return DOMElement
     */
    protected function appendSequence(DOMElement $parent, array $elements, bool $allowAdditionalElements = false): DOMElement
    {
        $node = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':sequence');
        $parent->appendChild($node);

        // Add to sequence
        foreach ($elements as $element) {
            $this->appendElement($node, $element);
        }

        // Append <xs:any> if additional elements are allowed
        if ($allowAdditionalElements) {
            $anyNode = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':any');
            $anyNode->setAttribute('minOccurs', '0');
            $anyNode->setAttribute('maxOccurs', 'unbounded');
            $node->appendChild($anyNode);
        }

        return $node;
    }

    /**
     * Undocumented function
     *
     * @param DOMElement $node
     * @param \SemanticTreehouse\Specification\MessageModel\ElementInterface[] $attributes
     * @return DOMElement
     */
    protected function addAttributes(DOMElement $node, array $attributes): DOMElement
    {
        // Add attributes directly to node
        foreach ($attributes as $attribute) {
            $this->appendAttribute($node, $attribute);
        }

        return $node;
    }

    protected function appendAttribute(DOMElement $parent, ElementInterface $element): DOMElement
    {
        $node = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':attribute');
        $parent->appendChild($node);

        $node->setAttribute('name', $element->getName());

        // Add multiplicity constraints
        $min = $element->getMinMultiplicity();
        $max = $element->getMaxMultiplicity();

        if ($min !== 0 && $min !== 1) {
            throw new ServerErrorException("Min multiplicity for XML attributes MUST be 0 or 1. Min multiplicity for attribute '{$element->getId()}' is {$min}");
        }
        if ($max !== 0 && $max !== 1) {
            $max ??= 'n';
            throw new ServerErrorException("Max multiplicity for XML attributes MUST be 0 or 1. Max multiplicity for attribute '{$element->getId()}' is {$max}");
        }

        if ($max === 0) {
            $node->setAttribute('use', 'prohibited');
        } elseif ($min === 1) {
            $node->setAttribute('use', 'required');
        } else {
            // $node->setAttribute('use', 'optional'); // this is the default for attributes
        }

        // Add <xsd:annotation> child (e.g. including element defintion)
        $this->appendAnnotation($node, $element);

        // Add type
        $type = $element->getType();

        // IMPORTANT: In the code below we dertermine how to specify this element. The order of the if-clauses is important!
        // We use an early return pattern with the following logic:
        // 1a If attribute type is available as global simple type -> add type attribute referring to that type
        // 1b If type is available as global simple type, but needs to be restricted -> add local simple type
        // 2. If no type is defined, but element has restrictions -> add local simple type
        // 3. Add type attribute

        // 1. Element is of type global simpleType
        if (array_key_exists($type->getId(), $this->availableGlobalSimpleTypes)) {
            // 1a. If exactly the same as simpleType (i.e. no local restriction)
            if ($type->isEqualTo($this->availableGlobalSimpleTypes[$type->getId()])) {
                // SimpleTypes are defined in the targetNamespace of the XSD
                $node->setAttribute('type', $type->getName());

            // 1b. Else create a local restriction
            } else {
                $this->appendLocalSimpleType($node, $type);
            }

            return $node;
        }

        // 2. Create and add local restriction type
        if ($type->hasRestrictions()) {
            $this->appendLocalSimpleType($node, $type);
            return $node;
        }

        // 3. Else add type attribute
        $this->addTypeAttribute($node, $element);

        return $node;
    }

    /**
     * Adds type attribute to given node using information provided in the elementDefinition
     *
     * @param \DOMElement $node
     * @param \SemanticTreehouse\Specification\MessageModel\ElementInterface $element
     * @return \DOMElement
     */
    protected function addTypeAttribute(DOMElement $node, ElementInterface $element): DOMElement
    {
        $type = $element->getType();
        $datatypeName = $type->getXmlDatatypeName();

        // Anonymous type (i.e. no name)
        if ($type->isAnonymous()) {
            if ($datatypeName === null) {
                $node->appendChild(
                    $node->ownerDocument->createComment("WARNING! Adding type attribute for element without type specified, defaulting to xs:anySimpleType")
                );
                $node->setAttribute('type', $this->nsMap->getPrefix(self::XS_NS) . ':' . 'anySimpleType');
            } else {
                $node->setAttribute('type', $this->nsMap->getPrefix(self::XS_NS) . ':' . $datatypeName);
            }
            
            return $node;
        }

        // Type defined as global simple or complex type
        if (array_key_exists($type->getId(), array_merge($this->availableGlobalSimpleTypes, $this->availableGlobalComplexTypes))) {
            $node->setAttribute('type', $type->getName());
            return $node;
        }

        // Other type, not defined in this schema document and also not a derivation of xs base datatype.
        $prefix = $this->nsMap->getPrefix($type->getNamespaceUri());
        $node->setAttribute('type', "{$prefix}:{$type->getName()}");

        return $node;
    }

    protected function appendSimpleContent(DOMElement $parent, ElementInterface $element, ElementTypeInterface $type): DOMElement
    {
        $node = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':simpleContent');
        $parent->appendChild($node);

        $this->appendExtension($node, $element, $type);

        return $node;
    }

    protected function appendExtension(DOMElement $parent, ElementInterface $element, ElementTypeInterface $type): DOMElement
    {
        $node = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':extension');
        $parent->appendChild($node);

        if ($type->isAnonymous()) {
            if ($type->getBaseDatatypeUri() === null) {
                $node->appendChild($node->ownerDocument->createComment("WARNING! Adding base attribute for element without type specified, defaulting to xs:anySimpleType"));
                $node->setAttribute('type', $this->nsMap->getPrefix(self::XS_NS) . ':' . 'anySimpleType');
            } else {
                // Anonymous subclass of base datatype should set the type to that datatype.
                $node->setAttribute('type', $this->nsMap->getPrefix(self::XS_NS) . ':' . $type->getXmlDatatypeName());
            }
        } else {
            $prefix = $this->nsMap->getPrefix($type->getNamespaceUri());
            $node->setAttribute('base', $prefix . ':' . $type->getName());
        }

        $this->addAttributes($node, $element->getAttributes(true));

        return $node;
    }

    protected function appendLocalSimpleType(DOMElement $parent, ElementTypeInterface $type): DOMElement
    {
        $node = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':simpleType');
        $parent->appendChild($node);

        $this->appendRestriction($node, $type);

        return $node;
    }

    protected function appendAnnotation(DOMElement $parent, ElementInterface $element): ?DOMElement
    {
        if (is_null($element->getDefinition()) && empty($element->getUsageNotes())) {
            return null;
        }

        $annotation = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':annotation');
        $parent->appendChild($annotation);

        $docNode = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':documentation');
        $annotation->appendChild($docNode);

        // Add <sth:definition> element
        if (!is_null($element->getDefinition())) {
            $docNode->appendChild(
                $this->document->createElementNS(self::STH_NAMESPACE, $this->nsMap->getPrefix(self::STH_NAMESPACE) . ':definition', $element->getDefinition() ?? '')
            );
        }

        // Add <sth:note> element
        foreach ($element->getUsageNotes() as $note) {
            $docNode->appendChild(
                $this->document->createElementNS(self::STH_NAMESPACE, $this->nsMap->getPrefix(self::STH_NAMESPACE) . ':note', $note)
            );
        }

        return $annotation;
    }

    protected function appendRestriction(DOMElement $parent, ElementTypeInterface $type): DOMElement
    {
        $restriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':restriction');

        // Simple data types will be restrictions with a base type.
        // Where we don't know the type, we use base xs:string
        if ($type->isPrimitiveDatatype(orSubclassOf: false)) {
            $restriction->setAttribute('base', $this->nsMap->getPrefix(self::XS_NS) . ':' . $type->getXmlDatatypeName());
        } elseif (
            array_key_exists($type->getId(), $this->availableGlobalSimpleTypes)
            && $type !== $this->availableGlobalSimpleTypes[$type->getId()] // this type must NOT be a restriction on itself
        ) {
            $restriction->setAttribute('base', $type->getName());
        } else {
            if ($type->getBaseDatatypeUri() === null) {
                // We can make the assumption it is a leaf node here
                $restriction->appendChild($restriction->ownerDocument->createComment("WARNING! Adding base attribute for restriction without type specified, defaulting to xs:anyURI"));
                $restriction->setAttribute('base', $this->nsMap->getPrefix(self::XS_NS) . ':anyURI');
            } else {
                $restriction->setAttribute('base', $this->nsMap->getPrefix(self::XS_NS) . ':' . $type->getXmlDatatypeName());
            }
        }
        $parent->appendChild($restriction);

        $restrictionSet = $type->getRestrictionSet();

        // Text restrictions.
        if (!is_null($pattern = $restrictionSet->pattern)) {
            $patternRestriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':pattern');
            $patternRestriction->setAttribute("value", $pattern);
            $restriction->appendChild($patternRestriction);
        }
        if (!is_null($minLength = $restrictionSet->minLength)) {
            $lengthRestriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':minLength');
            $lengthRestriction->setAttribute("value", (string) $minLength);
            $restriction->appendChild($lengthRestriction);
        }
        if (!is_null($maxLength = $restrictionSet->maxLength)) {
            $lengthRestriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':maxLength');
            $lengthRestriction->setAttribute("value", (string) $maxLength);
            $restriction->appendChild($lengthRestriction);
        }
        if (!is_null($exactLength = $restrictionSet->length)) {
            $lengthRestriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':length');
            $lengthRestriction->setAttribute("value", (string) $exactLength);
            $restriction->appendChild($lengthRestriction);
        }

        // Numeric restrictions
        if (!is_null($minInclusive = $restrictionSet->minInclusive)) {
            $minRestriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':minInclusive');
            $minRestriction->setAttribute("value", (string) $minInclusive);
            $restriction->appendChild($minRestriction);
        }
        if (!is_null($minExclusive = $restrictionSet->minExclusive)) {
            $minRestriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':minExclusive');
            $minRestriction->setAttribute("value", (string) $minExclusive);
            $restriction->appendChild($minRestriction);
        }
        if (!is_null($maxInclusive = $restrictionSet->maxInclusive)) {
            $maxRestriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':maxInclusive');
            $maxRestriction->setAttribute("value", (string) $maxInclusive);
            $restriction->appendChild($maxRestriction);
        }
        if (!is_null($maxExclusive = $restrictionSet->maxExclusive)) {
            $maxRestriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':maxExclusive');
            $maxRestriction->setAttribute("value", (string) $maxExclusive);
            $restriction->appendChild($maxRestriction);
        }
        if (!is_null($maxFractionDigits = $restrictionSet->fractionDigits)) {
            $fractionRestriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':fractionDigits');
            $fractionRestriction->setAttribute("value", (string) $maxFractionDigits);
            $restriction->appendChild($fractionRestriction);
        }
        if (!is_null($maxTotalDigits = $restrictionSet->totalDigits)) {
            $totalDigitsRestriction = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':totalDigits');
            $totalDigitsRestriction->setAttribute("value", (string) $maxTotalDigits);
            $restriction->appendChild($totalDigitsRestriction);
        }

        // Fixed value restriction
        if (!is_null($fixedValue = $restrictionSet->getTrimmedFixedValue())) {
            $enumRestriction  = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':enumeration');
            $enumRestriction->setAttribute("value", $fixedValue);
            $restriction->appendChild($enumRestriction);
        }

        // Allowed values restriction
        // Skip when fixed value restriction is set
        if (is_null($fixedValue) && !empty($allowedValues = $restrictionSet->getTrimmedAllowedValues())) {
            foreach ($allowedValues as $value) {
                $enumRestriction  = $this->document->createElementNS(self::XS_NS, $this->nsMap->getPrefix(self::XS_NS) . ':enumeration');
                $enumRestriction->setAttribute("value", $value);
                $restriction->appendChild($enumRestriction);
            }
        }

        // TODO Also Codelists with multiple values? Then adapt method ElementType::hasRestrictions()
        // Code lists will become an enum with base type string?

        return $restriction;
    }
}
