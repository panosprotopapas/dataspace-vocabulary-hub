<?php

namespace SemanticTreehouse\Controller;

use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Controller\RdfContentTrait;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use SemanticTreehouse\Exception\AccessDeniedException;
use SemanticTreehouse\Specification\Codelist\Codelist;
use SemanticTreehouse\Specification\Codelist\SpreadsheetGenerator;
use SemanticTreehouse\Specification\Taxonomy\Generator\SkosGenerator;
use Slim\Http\Request;
use Slim\Http\Response;
use Slim\Http\Stream;

class CodelistController extends AbstractController
{
    use RdfContentTrait;
    
    protected function guard(): void
    {
        // TODO: check access based on INTERFACE roles instead of fixed role
        if (!$this->app->hasRole(['User'])) {
            throw new AccessDeniedException("You do not have the role 'User'");
        }
    }

    public function exportToExcel(Request $request, Response $response, array $args): Response
    {
        $this->guard();

        $codelist = Codelist::getCodelistById($args['codeListId']);

        $spreadsheet = SpreadsheetGenerator::fromCodelist($codelist);
        $writer = new Xlsx($spreadsheet);
        $handle = fopen('php://memory', 'w+'); // save file temporary in memory because writer doesn't support streams yet
        $writer->save($handle);

        return $response
            ->withHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
            ->withHeader('Content-Disposition', "attachment; filename=\"Codelist-{$codelist->name}.xlsx\"")
            ->withBody(new Stream($handle));

        return $response;
    }

    public function exportToSkos(Request $request, Response $response, array $args): Response
    {
        $this->guard();
        
        $codelist = Codelist::getCodelistById($args['codeListId']);

        return $this->serializeGraph(
            graph: SkosGenerator::fromCodelist($codelist, $this->app),
            response: $response,
            format: $this->rdfContentNegotiation($request),
            filename: "Codelist-{$codelist->name}",
        );
    }
}
