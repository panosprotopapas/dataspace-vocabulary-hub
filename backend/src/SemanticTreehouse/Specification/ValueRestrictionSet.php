<?php

namespace SemanticTreehouse\Specification;

use Swaggest\JsonSchema\Schema;

/**
 * Covers large part of the XML schema facets (i.e. datatype restrictions)
 * See: https://www.w3schools.com/xml/schema_facets.asp
 * Currently not supported: whiteSpace
 */
class ValueRestrictionSet
{
    public ?float $minInclusive = null;
    public ?float $maxInclusive = null;
    public ?float $minExclusive = null;
    public ?float $maxExclusive = null;
    public ?int $fractionDigits = null;
    public ?int $totalDigits = null;
    public ?int $minLength = null;
    public ?int $maxLength = null;
    public ?int $length = null;
    public ?string $pattern = null;
    public ?string $fixedValue = null; // is enumeration of 1 item
    public array $allowedValues = []; // xs:enumeration

    public function __toString(): string
    {
        return "minInc :"       . $this->minInclusive
            . "maxInc :"        . $this->maxInclusive
            . "minExc :"        . $this->minExclusive
            . "maxExc :"        . $this->maxExclusive
            . "totDig :"        . $this->totalDigits
            . "fractDig :"      . $this->fractionDigits
            . "minLen :"        . $this->minLength
            . "maxLen :"        . $this->maxLength
            . "exactLen :"      . $this->length
            . "pattern :"       . $this->pattern
            . "fixedVal :"      . $this->fixedValue
            . "allowedVal :"    . var_export($this->allowedValues, true);
    }

    public function hasRestrictions(): bool
    {
        // Textual restrictions (that are not empty or 0 for textpattern and minLength)
        if ($this->pattern !== null || $this->minLength !== null || $this->maxLength !== null || $this->length !== null) {
            return true;
        }
        // Min Max Numeric restrictions
        if ($this->minInclusive !== null || $this->minExclusive !== null || $this->maxInclusive !== null || $this->maxExclusive !== null) {
            return true;
        }
        // Digits restrictions
        if ($this->totalDigits !== null || $this->fractionDigits !== null) {
            return true;
        }
        // Fixed and allowed value restriction
        if ($this->fixedValue !== null || !empty($this->allowedValues)) {
            return true;
        }

        return false;
    }

    /**
     * Merges two ValueRestrictionsSets by taking the most strict value for each aspects
     * If aspects cannot be compaired, $setB takes precedence
     */
    public function mergeInto(ValueRestrictionSet $setB): self
    {
        // Take the most strict value for these aspects
        $this->minInclusive = max($setB->minInclusive, $this->minInclusive);
        $this->maxInclusive = self::myMin($setB->maxInclusive, $this->maxInclusive);
        $this->minExclusive = max($setB->minExclusive, $this->minExclusive);
        $this->maxExclusive = self::myMin($setB->maxExclusive, $this->maxExclusive);
        $this->minLength = max($setB->minLength, $this->minLength);
        $this->maxLength = self::myMinInt($setB->maxLength, $this->maxLength);

        // Aspects that cannot be compaired; $setB takes precedence if aspect is specified
        $this->totalDigits = $setB->totalDigits ?? $this->totalDigits;
        $this->fractionDigits = $setB->fractionDigits ?? $this->fractionDigits;
        $this->length = $setB->length ?? $this->length;
        $this->pattern = $setB->pattern ?? $this->pattern;
        $this->fixedValue = $setB->fixedValue ?? $this->fixedValue;

        // Merge allowed values restrictions
        // Below is a naïve implementation, because if we merge 3 sets A,B first and then C later
        // the intersection of A and B could be empty, which then results in set C being the allowed values set.
        // Let's leave it for now. Solving the naïve implementation requires refactoring the use of allowedValues
        // by introducing null posibility.
        if (empty($this->allowedValues)) {
            $this->allowedValues = $setB->allowedValues;
        } else {
            // If allowed values sets are not empty, take the intersection of both sets
            if (!empty($setB->allowedValues)) {
                $this->allowedValues = array_values(array_intersect($setB->allowedValues, $this->allowedValues));
            }
            // Else, keep setA: do nothing
        }
        
        return $this;
    }

    public static function isEqual(ValueRestrictionSet $setA, ValueRestrictionSet $setB): bool
    {
        return $setA->minInclusive      === $setB->minInclusive
            && $setA->maxInclusive      === $setB->maxInclusive
            && $setA->minExclusive      === $setB->minExclusive
            && $setA->maxExclusive      === $setB->maxExclusive
            && $setA->totalDigits       === $setB->totalDigits
            && $setA->fractionDigits    === $setB->fractionDigits
            && $setA->minLength         === $setB->minLength
            && $setA->maxLength         === $setB->maxLength
            && $setA->length            === $setB->length
            && $setA->pattern           === $setB->pattern
            && $setA->fixedValue        === $setB->fixedValue
            && $setA->allowedValues     === $setB->allowedValues
        ;
    }

    /**
     * Return minimum of two values. Null means unlimited/unbounded
     * We need this function because php min() casts null to 0; thereby null is not considered unbounded
     */
    public static function myMin(?float $a, ?float $b): ?float
    {
        return is_null($a) ? $b : (is_null($b) ? $a : min($a, $b));
    }

    public static function myMinInt(?int $a, ?int $b): ?int
    {
        return is_null($a) ? $b : (is_null($b) ? $a : min($a, $b));
    }

    /**
     * Instantiate a ValueRestrictionSet from a OWL Datatype restriction definition
     * We support the normative constraining facets from the XML schema namespace
     * See: https://www.w3.org/TR/2012/REC-owl2-syntax-20121211/#Datatype_Maps
     */
    public static function fromOwlDatatypeRestriction(\EasyRdf\Resource $restriction): self
    {
        $set = new self();

        if ($restriction->hasProperty('xsd:minInclusive')) {
            $set->minInclusive = (float) $restriction->getLiteral('xsd:minInclusive')->getValue();
        }
        if ($restriction->hasProperty('xsd:maxInclusive')) {
            $set->maxInclusive = (float) $restriction->getLiteral('xsd:maxInclusive')->getValue();
        }
        if ($restriction->hasProperty('xsd:minExclusive')) {
            $set->minExclusive = (float) $restriction->getLiteral('xsd:minExclusive')->getValue();
        }
        if ($restriction->hasProperty('xsd:maxExclusive')) {
            $set->maxExclusive = (float) $restriction->getLiteral('xsd:maxExclusive')->getValue();
        }
        if ($restriction->hasProperty('xsd:fractionDigits')) {
            $set->fractionDigits = (int) $restriction->getLiteral('xsd:fractionDigits')->getValue();
        }
        if ($restriction->hasProperty('xsd:totalDigits')) {
            $set->totalDigits = (int) $restriction->getLiteral('xsd:totalDigits')->getValue();
        }
        if ($restriction->hasProperty('xsd:minLength')) {
            $set->minLength = (int) $restriction->getLiteral('xsd:minLength')->getValue();
        }
        if ($restriction->hasProperty('xsd:maxLength')) {
            $set->maxLength = (int) $restriction->getLiteral('xsd:maxLength')->getValue();
        }
        if ($restriction->hasProperty('xsd:length')) {
            $set->length = (int) $restriction->getLiteral('xsd:length')->getValue();
        }
        if ($restriction->hasProperty('xsd:pattern')) {
            $set->pattern = $restriction->getLiteral('xsd:pattern')->getValue();
        }

        return $set;
    }

    /**
     * Instantiate a ValueRestrictionSet from a SHACL Property shape definition
     */
    // TODO: is the list of SHACL constraints complete? What about other aspects of our ValueRestrictionSet: totalDigits, fractionDigits, length, fixedValue, allowedValues
    public static function fromShaclPropertyShape(\EasyRdf\Resource $propShape): self
    {
        $set = new self();

        if ($propShape->hasProperty('sh:minExclusive')) {
            $set->minExclusive = (float) $propShape->getLiteral('sh:minExclusive')->getValue();
        }
        if ($propShape->hasProperty('sh:maxExclusive')) {
            $set->maxExclusive = (float) $propShape->getLiteral('sh:maxExclusive')->getValue();
        }
        if ($propShape->hasProperty('sh:minInclusive')) {
            $set->minInclusive = (float) $propShape->getLiteral('sh:minInclusive')->getValue();
        }
        if ($propShape->hasProperty('sh:maxInclusive')) {
            $set->maxInclusive = (float) $propShape->getLiteral('sh:maxInclusive')->getValue();
        }
        if ($propShape->hasProperty('sh:minLength')) {
            $set->minLength = (int) $propShape->getLiteral('sh:minLength')->getValue();
        }
        if ($propShape->hasProperty('sh:maxLength')) {
            $set->maxLength = (int) $propShape->getLiteral('sh:maxLength')->getValue();
        }
        if ($propShape->hasProperty('sh:pattern')) {
            $set->pattern = $propShape->getLiteral('sh:pattern')->getValue();
        }
        return $set;
    }

    /**
     * Create a ValueRestrictionSet from a JSON Schema definition
     */
    public static function fromJsonSchema(Schema $schema): self
    {
        $set = new self();
        if ($schema->enum !== null) {
            $set->allowedValues = $schema->enum;
        }
        if ($schema->minLength !== null) {
            $set->minLength = (int) $schema->minLength;
        }
        if ($schema->maxLength !== null) {
            $set->maxLength = (int) $schema->maxLength;
        }
        if ($schema->minimum !== null) {
            $set->minInclusive = $schema->minimum;
        }
        if ($schema->maximum !== null) {
            $set->maxInclusive = $schema->maximum;
        }
        if ($schema->exclusiveMinimum !== null) {
            $set->minExclusive = $schema->exclusiveMinimum;
        }
        if ($schema->exclusiveMaximum !== null) {
            $set->maxExclusive = $schema->exclusiveMaximum;
        }
        if ($schema->pattern !== null) {
            // Remove ^ and $
            $set->pattern = rtrim(ltrim($schema->pattern, "^"), "$");
        }
        return $set;
    }

    public function getTrimmedAllowedValues(): array
    {
        return array_map(
            function ($allowedValue) {
                return trim($allowedValue, "<>");
            },
            $this->allowedValues
        );
    }

    public function getTrimmedFixedValue(): ?string
    {
        return is_null($this->fixedValue) ? null : trim($this->fixedValue, "<>");
    }
}
