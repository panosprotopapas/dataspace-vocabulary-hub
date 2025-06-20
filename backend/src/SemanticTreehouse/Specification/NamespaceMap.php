<?php

namespace SemanticTreehouse\Specification;

use ArrayIterator;
use IteratorAggregate;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\ServerErrorException;
use Traversable;

class NamespaceMap implements IteratorAggregate
{
    /**
     * List of all registered namespaces
     *
     * @var array<string,string>
     */
    protected $namespaces = [];

    /**
     * Index that can be used when no prefix is specified when adding a namespace
     * The prefix is set to 'ns0', 'ns1', etc.
     */
    protected int $freeIndex = 0;

    /**
     * @param string $uri
     * @param string|null $prefix
     * @param boolean $fixPrefix Adapt the given prefix is this is already in use for another namespace
     * @return NamespaceMap $this
     */
    public function addNamespace(string $uri, ?string $prefix = null, bool $fixPrefix = false): NamespaceMap
    {
        $uri = self::uriWithPostfix($uri);
        $prefix = $prefix ?? ('ns' . $this->freeIndex++);

        // TODO: add checks here for right format of namespace uri and prefix

        foreach ($this->namespaces as $key => $value) {
            // Prevent two different namespaces with same prefix
            if ($prefix === $key && $uri !== $value) {
                if ($fixPrefix) {
                    $prefix .= $this->freeIndex++;
                } else {
                    throw new BadRequestException("Cannot register two namespaces with the same prefix: '{$uri}' and '{$value}' both map to '{$prefix}'");
                }
            }

            // Note! Same namespace with different prefix is allowed, e.g.
            // ns1 = http://example.com
            // ns2 = http://example.com

            // Skip when namespace-prefix combination is already registered
            if ($uri === $value && $prefix === $key) {
                return $this;
            }
        }

        $this->namespaces[$prefix] = $uri;

        return $this;
    }

    /**
     * Get prefix for given URI
     * If URI is not present in namespace map yet, it is automatically added and assigned a prefix
     *
     * @param string $uri
     * @return string
     */
    public function getPrefix(string $uri): string
    {
        $uri = self::uriWithPostfix($uri);
        if (!$this->hasNamespace($uri)) {
            $this->addNamespace($uri);
        }
        return array_search($uri, $this->namespaces, true);
    }

    public function getIterator(): Traversable
    {
        return new ArrayIterator($this->namespaces);
    }

    public function hasNamespace(string $uri): bool
    {
        $uri = self::uriWithPostfix($uri);
        return in_array($uri, $this->namespaces);
    }

    public static function uriWithPostfix(string $uri, string $defaultPostfix = '#'): string
    {
        // A namespace URI must end with a '#' or '/' in our implementation
        // By default add a '#' if this is not the case
        if (!in_array(substr($uri, -1), ['#', '/', $defaultPostfix])) {
            return $uri .= $defaultPostfix;
        }
        return $uri;
    }

    public static function getLocalName(string $uri): string
    {
        $list = preg_split('/[\/#]/', $uri, -1, PREG_SPLIT_NO_EMPTY);

        if ($list === false) { // @phan-suppress-current-line PhanTypeComparisonFromArray
            throw new ServerErrorException("An error occured in preg_split function");
        }

        if (empty($list)) {
            throw new ServerErrorException("Preg_split function returned empty list for uri '{$uri}'");
        }

        return array_pop($list); // last item in array
    }

    /**
     * Returns namespace part of the given uri
     * e.g. for https://ns.semantic-treehouse.nl/abc --> https://ns.semantic-treehouse.nl/
     */
    public static function getNamespaceUri(string $uri): ?string
    {
        $localName = self::getLocalName($uri);
        $namespace = substr($uri, 0, -strlen($localName));

        return $namespace === '' ? null : self::uriWithPostfix($namespace);
    }

    /**
     * Construct full URI based on namespace uri, local name and delimiter
     */
    public static function makeUri(string $nsUri, string $localName, string $delimiter = '#'): string
    {
        // Prevent double delimiter
        if (in_array(substr($nsUri, -1), ['#', '/', $delimiter])) {
            return $nsUri . $localName;
        }
        
        return $nsUri . $delimiter . $localName;
    }
}
