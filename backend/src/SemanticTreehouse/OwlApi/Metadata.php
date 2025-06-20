<?php

namespace SemanticTreehouse\OwlApi;

abstract class Metadata
{
    public const STH_PREFIX        = 'sth',
                 STH_NAMESPACE     = 'https://ns.semantic-treehouse.nl/metadata/',
                 // We use prefixed property names here, because in EasyRDF v0.9.1 there is an issue in the EasyRdf\Graph::get() method causing full property URIs not being found
                 PROPERTY_PRIO     = 'sth:propertyPrio';
}
