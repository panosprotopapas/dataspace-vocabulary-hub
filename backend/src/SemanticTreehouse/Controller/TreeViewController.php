<?php

namespace SemanticTreehouse\Controller;

use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Specification\MessageModel\MessageSpecification;
use SemanticTreehouse\FIT\Spreadsheet\SpreadsheetGenerator;
use Slim\Http\Request;
use Slim\Http\Response;
use Slim\Http\Stream;

class TreeViewController extends AbstractController
{
    public function exportToSpreadsheet(Request $request, Response $response, array $args = []): Response
    {
        $msgSpec = MessageSpecification::fromInterfaceData($args['messageId']);

        $spreadsheet = SpreadsheetGenerator::fromMessageSpecification($msgSpec);
        $writer = new Xlsx($spreadsheet);
        $handle = fopen('php://memory', 'w+'); // save file temporary in memory because writer doesn't support streams yet
        $writer->save($handle);

        $filename = "{$msgSpec->modelVersion->getNameAndVersion()} - {$msgSpec->getRootElement()->getName()}.xlsx";

        return $response
            ->withHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
            ->withHeader('Content-Disposition', "attachment; filename=\"{$filename}\"")
            ->withBody(new Stream($handle));
    }

    public function copyFromPredecessor(Request $request, Response $response, array $args = []): Response
    {
        $elementId = $args['elementId'];
        $predecessorElementId = $args['predecessorElementId'];

        $element = MessageSpecification::fromInterfaceData($elementId)->getElement($elementId);
        $predecessorElement = MessageSpecification::fromInterfaceData($predecessorElementId)->getElement($predecessorElementId);
        
        // TODO: implement access control check for MessageSpecification::fromInterfaceData to make sure that a user also has
        // access to the message it is copying from

        $transaction = $this->app->newTransaction();
        
        // Process request
        $element->copyFrom(otherElement: $predecessorElement, copySubElements: true, copySubElementsRecursive: true);

        $transaction->runExecEngine()->close();

        if (!$transaction->invariantRulesHold()) {
            return $response->withJson(
                [
                  'notifications'         => $this->app->userLog()->getAll(),
                  'invariantRulesHold'    => $transaction->invariantRulesHold(),
                  'isCommitted'           => $transaction->isCommitted(),
                ],
                400,
                JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
            );
        }

        return $response->withJson('ok', 200, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    }
}
