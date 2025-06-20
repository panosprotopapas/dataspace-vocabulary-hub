<?php

namespace SemanticTreehouse\SHACL;

use EasyRdf\Graph;
use EasyRdf\Literal;
use EasyRdf\Resource;
use SemanticTreehouse\Specification\ValueRestrictionSet;
use SemanticTreehouse\SHACL\Shape;
use SemanticTreehouse\SHACL\ShapesGraph;
use SemanticTreehouse\SHACL\RdfList;
use SemanticTreehouse\Utils\EasyRdfHelper;

/**
 * sh:PropertyShape
 *
 * A property shape is a shape in the shapes graph that is the subject of a triple that has sh:path as its
 * predicate. A shape has at most one value for sh:path. Each value of sh:path in a shape must be a well-
 * formed SHACL property path. It is recommended, but not required, for a property shape to be declared as a
 * SHACL instance of sh:PropertyShape. SHACL instances of sh:PropertyShape have one value for the property sh:path.
 *
 * Informally, property shapes specify constraints that need to be met with respect to nodes that can be reached
 * from the focus node either by directly following a given property (specified as an IRI) or any other SHACL
 * property path, specified using sh:path.
 */
class PropertyShape extends Shape
{
    /**
     * sh:pathResource
     *
     * SHACL includes RDF terms to represent the following subset of SPARQL property paths: PredicatePath,
     * InversePath, SequencePath, AlternativePath, ZeroOrMorePath, OneOrMorePath and ZeroOrOnePath.
     *
     * NOTE We currently only support PredicatePath, so URI of the path
     */
    public ?string $path = null;

    /**
     * sh:name
     *
     * Property shapes may have one or more values for sh:name to provide human-readable labels for the property in
     * the target where it appears. If present, tools should prefer those locally specified labels over globally specified
     * labels at the rdf:Property itself. For example, if a form displays a node that is in the target of a given property
     * shape with an sh:name, then the tool should use the provided name. Similarly, property shape may have values
     * for sh:description to provide descriptions of the property in the given context. Both sh:name and sh:description
     * may have multiple values, but should only have one value per language tag.
     *
     * @var \EasyRdf\Literal[]
     */
    public array $name = [];

    /**
     * sh:description
     *
     * Property shapes may have one or more values for sh:name to provide human-readable labels for the property in
     * the target where it appears. If present, tools should prefer those locally specified labels over globally specified
     * labels at the rdf:Property itself. For example, if a form displays a node that is in the target of a given property
     * shape with an sh:name, then the tool should use the provided name. Similarly, property shape may have values
     * for sh:description to provide descriptions of the property in the given context. Both sh:name and sh:description
     * may have multiple values, but should only have one value per language tag.
     *
     * @var \EasyRdf\Literal[]
     */
    public array $description = [];

    /**
     * sh:order
     *
     * Property shapes may have one value for the property sh:order to indicate the relative order of the property
     * shape for purposes such as form building. The values of sh:order are decimals. sh:order is not used for
     * validation purposes and may be used with any type of subjects. If present at property shapes, the recommended
     * use of sh:order is to sort the property shapes in an ascending order, for example so that properties with smaller
     * order are placed above (or to the left) of properties with larger order.
     *
     * NOTE! According to the SHACL specification the sh:order is a float. We cast to an integer
     */
    public ?int $order = null;

    /**
     * sh:defaultValue
     *
     * Property shapes may have a single value for sh:defaultValue. The default value does not have fixed semantics
     * in SHACL, but may be used by user interface tools to pre-populate input widgets. The value type of the
     * sh:defaultValue should align with the specified sh:datatype or sh:class of the same shape.
     */
    public ?Literal $defaultValue = null;

    /**
     * sh:class
     *
     * The condition specified by sh:class is that each value node is a SHACL instance of a given type.
     *
     * Note that multiple values for sh:class are interpreted as a conjunction, i.e. the values need to be SHACL
     * instances of all of them.
     *
     * @var \EasyRdf\Resource[]
     */
    public array $class = [];

    /**
     * sh:datatype
     *
     * sh:datatype specifies a condition to be satisfied with regards to the datatype of each value node.
     *
     * The values of sh:datatype are typically datatypes, such as xsd:string. Note that using rdf:langString as value
     * of sh:datatype can be used to test if value nodes have a language tag. A shape has at most one value for sh:datatype.
     */
    public ?Resource $datatype = null;

    /**
     * sh:minCount
     *
     * sh:minCount specifies the minimum number of value nodes that satisfy the condition. If the minimum cardinality
     * value is 0 then this constraint is always satisfied and so may be omitted. A property shape has at most one value
     * for sh:minCount.
     */
    public int $minCount = 0;

    /**
     * sh:maxCount
     *
     * sh:maxCount specifies the maximum number of value nodes that satisfy the condition. A property shape has at most
     * one value for sh:maxCount.
     */
    public ?int $maxCount = null;

    /**
     * sh:node
     *
     * sh:node specifies the condition that each value node conforms to the given node shape.
     *
     * @var \SemanticTreehouse\SHACL\NodeShape[]
     */
    public array $node = [];

    /**
     * sh:minExclusive, sh:minInclusive, sh:maxExclusive, sh:maxInclusive, sh:minLength, sh:maxLength, sh:pattern
     *
     * For these constraints we reuse the ValueRestrictionSet class
     */
    public ValueRestrictionSet $valueRestrictions;

    /**
     * Usage notes in plain text.
     */
    public ?array $usageNotes = null;

    /**
     * Restriction notes in plain text.
     */
    public ?array $restrictionNotes = null;

    // Use the fromElement or fromResource builders
    public function __construct(ShapesGraph $shapesGraph, string $uri)
    {
        parent::__construct($shapesGraph, $uri);
    }

    public function getName(string $prefLang = 'en'): ?string
    {
        return EasyRdfHelper::findFirstWithMatchingLanguage($this->name, $prefLang)?->getValue();
    }

    public function getDescription(string $prefLang = 'en'): ?string
    {
        return EasyRdfHelper::findFirstWithMatchingLanguage($this->description, $prefLang)?->getValue();
    }

    public function addClass(string|Resource $resource): void
    {
        if ($resource instanceof Resource) {
            $this->class[] = $resource;
        }
        $this->class[] = $this->shapesGraph->makeRdfResource($resource);
    }

    public function addNodeShape(NodeShape $shape): void
    {
        $this->node[] = $shape;
    }

    public static function fromRdfResource(ShapesGraph $sg, Resource $resource): PropertyShape
    {
        $shape = new self($sg, $resource->getUri());
        $shape->enrichFromRdfResource($resource);

        $shape->path = $resource->getResource('sh:path')?->getUri();

        $shape->name = $resource->allLiterals('sh:name');
        $shape->description = $resource->allLiterals('sh:description');
        $shape->order = $resource->hasProperty('sh:order') ? (int) $resource->getLiteral('sh:order')?->getValue() : null;
        $shape->defaultValue = $resource->getLiteral('sh:defaultValue');
        $shape->node = array_map(fn (Resource $nodeShapeResource) => $sg->getNodeShape($nodeShapeResource), $resource->allResources('sh:node'));
        $shape->class = $resource->allResources('sh:class');
        $shape->datatype = $resource->getResource('sh:datatype');
        $shape->minCount = (int) $resource->getLiteral('sh:minCount')?->getValue();
        $shape->maxCount = $resource->hasProperty('sh:maxCount') ? (int) $resource->getLiteral('sh:maxCount')?->getValue() : null;
        $shape->valueRestrictions = ValueRestrictionSet::fromShaclPropertyShape($resource);

        return $shape;
    }

    public function toRdfResource(Graph $graph): Resource
    {
        $shape = $this->makeRdfResource($graph, ['sh:PropertyShape']);

        EasyRdfHelper::addLiteral($shape, 'sh:name', $this->name);
        EasyRdfHelper::addLiteral($shape, 'sh:description', $this->description);
        EasyRdfHelper::addLiteral($shape, 'sh:order', $this->order);

        EasyRdfHelper::addLiteral($shape, 'rdfs:comment', $this->usageNotes);
        EasyRdfHelper::addLiteral($shape, 'rdfs:comment', $this->restrictionNotes);

        $shape->addResource('sh:path', $this->path ?? $graph->newBNode('sh:PredicatePath'));

        if (!is_null($this->datatype)) {
            $shape->addResource('sh:datatype', $this->datatype);
        }
        array_walk($this->class, fn ($class) => $shape->addResource('sh:class', $class));
        array_walk($this->node, fn (NodeShape $nodeShape) => $shape->addResource('sh:node', $nodeShape->uri));

        EasyRdfHelper::addLiteral($shape, 'sh:minCount', $this->minCount === 0 ? null : $this->minCount);
        EasyRdfHelper::addLiteral($shape, 'sh:maxCount', $this->maxCount);

        if ($this->valueRestrictions->hasRestrictions()) {
            EasyRdfHelper::addLiteral($shape, 'sh:minInclusive', $this->valueRestrictions->minInclusive);
            EasyRdfHelper::addLiteral($shape, 'sh:maxInclusive', $this->valueRestrictions->maxInclusive);
            EasyRdfHelper::addLiteral($shape, 'sh:minExclusive', $this->valueRestrictions->minExclusive);
            EasyRdfHelper::addLiteral($shape, 'sh:maxExclusive', $this->valueRestrictions->maxExclusive);
            EasyRdfHelper::addLiteral($shape, 'sh:minLength', $this->valueRestrictions->minLength);
            EasyRdfHelper::addLiteral($shape, 'sh:maxLength', $this->valueRestrictions->maxLength);

            // Exact length overrides min and max length
            if (!is_null($this->valueRestrictions->length)) {
                $shape->set('sh:minLength', $this->valueRestrictions->length);
                $shape->set('sh:maxLength', $this->valueRestrictions->length);
            }

            EasyRdfHelper::addLiteral($shape, 'sh:pattern', $this->valueRestrictions->pattern);
            EasyRdfHelper::addMaybeResource($shape, 'sh:defaultValue', $this->valueRestrictions->fixedValue);

            // Fixed value takes precedence for sh:in
            if (!is_null($this->valueRestrictions->fixedValue)) {
                $shape->addResource(
                    'sh:in',
                    RdfList::make($graph, [$this->valueRestrictions->fixedValue]),
                );
            } elseif (!empty($this->valueRestrictions->allowedValues)) {
                $shape->addResource(
                    'sh:in',
                    RdfList::make($graph, $this->valueRestrictions->allowedValues)
                );
            }
        }

        return $shape;
    }
}
