<?php

declare(strict_types=1);

namespace Tests\Unit\FIT\Wizard;

use EasyRdf\Graph;
use PHPUnit\Framework\TestCase;
use SemanticTreehouse\OwlApi\AResource;

class OntologyGraphTest extends TestCase
{
    /**
     * @test
     * @dataProvider Tests\Unit\FIT\OntologyProvider::getFilePaths
     * @doesNotPerformAssertions
     */
    public function itParsesAnOntology(string $fileName): void
    {
        $graph = new Graph();
        $graph->parseFile($fileName);
    }

    /**
     * Regression test for issue #1021
     * Recursion in class classification tree should not cause infinte loop
     *
     * @test
     * @dataProvider Tests\Unit\FIT\OntologyProvider::getFilePaths
     * @doesNotPerformAssertions
     */
    public function noInfiniteLoopForRecursion(string $fileName): void
    {
        $graph = new Graph();
        $graph->parseFile($fileName);

        foreach ($graph->resources() as $resource) {
            AResource::getAllClassesOf($resource);
        }
    }
}
