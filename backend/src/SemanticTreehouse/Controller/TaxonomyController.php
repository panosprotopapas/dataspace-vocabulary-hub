<?php

namespace SemanticTreehouse\Controller;

use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Controller\RdfContentTrait;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\NotFoundException;
use SemanticTreehouse\Specification\Taxonomy\Generator\CsvGenerator;
use SemanticTreehouse\Specification\Taxonomy\Generator\SkosGenerator;
use SemanticTreehouse\Specification\Taxonomy\Generator\SpreadsheetGenerator;
use SemanticTreehouse\Specification\Taxonomy\TaxonomyVersion;
use SemanticTreehouse\Specification\Taxonomy\GeneratorStyle\StyleType;
use SemanticTreehouse\Utils\TextGeneratorStream;
use Slim\Http\Request;
use Slim\Http\Response;
use Slim\Http\Stream;
use SemanticTreehouse\Specification\Taxonomy\GeneratorStyle\CollapsedStyle;
use SemanticTreehouse\Specification\Taxonomy\GeneratorStyle\ColumnsStyle;
use SemanticTreehouse\Specification\Taxonomy\GeneratorStyle\GeneratorStyleInterface;
use SemanticTreehouse\Specification\Taxonomy\TaxonomyConcept;

class TaxonomyController extends AbstractController
{
    use RdfContentTrait;
    
    public function exportAsSKOS(Request $request, Response $response, array $args = []): Response
    {
        $this->requireRoles('User');

        $taxonomyVersion = TaxonomyVersion::fromResource($args['taxonomyVersionId']);

        return $this->serializeGraph(
            graph: SkosGenerator::fromTaxonomyVersion($taxonomyVersion),
            response: $response,
            format: $this->rdfContentNegotiation($request),
            filename: "skos-{$taxonomyVersion->getName()}",
        );
    }

    public function exportToSpreadsheet(Request $request, Response $response, array $args = []): Response
    {
        $this->requireRoles('User');

        $taxonomyVersion = TaxonomyVersion::fromResource($args['taxonomyVersionId']);
        // $taxonomyVersion = TaxonomyVersion::fromCustomQuery($this->app, $args['taxonomyVersionId']);

        $spreadsheetGenerator = new SpreadsheetGenerator(
            taxonomyVersion: $taxonomyVersion,
            generatorStyle: $this->determineGeneratorStyle($request, $taxonomyVersion),
        );

        $conceptId = $request->getQueryParam('entryConcept', null);
        if ($conceptId !== null) {
            $writer = new Xlsx($spreadsheetGenerator->getConcept($this->getConceptById($taxonomyVersion, $conceptId)));
        } else {
            $writer = new Xlsx($spreadsheetGenerator->getTopLevelConcepts());
        }

        $handle = fopen('php://memory', 'w+'); // save file temporary in memory because writer doesn't support streams yet
        $writer->save($handle);

        return $response
            ->withHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
            ->withHeader('Content-Disposition', "attachment; filename=\"export-{$taxonomyVersion->getName()}.xlsx\"")
            ->withBody(new Stream($handle));
    }

    public function exportToCsv(Request $request, Response $response, array $args = []): Response
    {
        $this->requireRoles('User');

        $taxonomyVersion = TaxonomyVersion::fromCustomQuery($this->app, $args['taxonomyVersionId']);

        $csvGenerator = new CsvGenerator(
            taxonomyVersion: $taxonomyVersion,
            generatorStyle: $this->determineGeneratorStyle($request, $taxonomyVersion),
        );

        $gzip = str_contains($request->getHeaderLine('Accept-Encoding'), 'gzip');
        $conceptId = $request->getQueryParam('entryConcept', null);
        if ($conceptId !== null) {
            $stream = new TextGeneratorStream($csvGenerator->getConcept($this->getConceptById($taxonomyVersion, $conceptId)), $gzip);
        } else {
            $stream = new TextGeneratorStream($csvGenerator->getTopLevelConcepts(), $gzip);
        }

        if ($gzip) {
            $response = $response->withHeader('Content-Encoding', 'gzip');
        }

        return $response
            ->withHeader('Content-Type', 'text/csv')
            ->withHeader('Content-Disposition', "attachment; filename=\"export-{$taxonomyVersion->getName()}.csv\"")
            ->withBody($stream);
    }

    protected function getConceptById(TaxonomyVersion $taxonomyVersion, string $conceptId): TaxonomyConcept
    {
        $concept = $taxonomyVersion->getConceptById($conceptId);
        if ($concept === null) {
            throw new NotFoundException("Entry concept with id '{$conceptId}' not found");
        }
        return $concept;
    }

    protected function determineGeneratorStyle(Request $request, TaxonomyVersion $taxonomyVersion): GeneratorStyleInterface
    {
        // Default tree style is columns. Alternative option is collapsed.
        $treeStyle = StyleType::tryFrom($request->getQueryParam('treeStyle', 'columns'));
        if ($treeStyle === null) {
            throw new BadRequestException(
                "Invalid query param 'treeStyle'. Valid options are: " .
                implode(", ", array_column(StyleType::cases(), 'value'))
            );
        }

        // We use here the default of 2 levels, with a maximum of 5.
        // More levels might significantly increase waiting time or is not even possible for certain taxonomies
        $levelsDeep = filter_var($request->getParam('levels', 2), FILTER_VALIDATE_INT);
        if ($levelsDeep === false || $levelsDeep < 0 || $levelsDeep  > 5) {
            throw new BadRequestException("Query param 'levels' must be an integer between (inclusive) 0 and 5. Defaults to 2");
        }

        // Determines if we include Metadata for the taxonomy exported items.
        $withMetadata = $this->paramToBool($request, 'withMetadata', true);

        return match ($treeStyle) {
            StyleType::Collapsed => new CollapsedStyle(
                maxLevelsDeep: $levelsDeep,
            ),
            default => new ColumnsStyle(
                maxLevelsDeep: $levelsDeep,
                metadataTypes: $withMetadata ? $taxonomyVersion->projectMetadataTypes : []
            ),
        };
    }
}
