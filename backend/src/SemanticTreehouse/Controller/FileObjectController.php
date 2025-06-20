<?php

namespace SemanticTreehouse\Controller;

use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\NotFoundException;
use Slim\Http\Request;
use Slim\Http\Response;
use Slim\Http\Stream;

class FileObjectController extends AbstractController
{
    public function getObject(Request $request, Response $response, array $args): Response
    {
        $fs = $this->app->fileSystem();
        $objectId = $args['objectId'];
        $fileName = $args['fileName']; // not needed

        $fileObject = $this->app->getModel()->getConceptByLabel('FileObject')->makeAtom($objectId);
        if (!$fileObject->exists()) {
            throw new NotFoundException("Resource not found");
        }
        $filePath = $fileObject->getLinks('filePath[FileObject*FilePath]')[0]->tgt()->getId();
        
        // Check if filePath exists
        if (!$fs->fileExists($filePath)) {
            throw new NotFoundException("File not found: '{$filePath}'");
        }

        $fileResource = $fs->readStream($filePath);
        $stream = new Stream($fileResource); // create a stream instance for the response body
        $mimeType = $fs->mimetype($filePath);
        if ($mimeType === false) {
            $mimeType = 'application/octet-stream'; // the "octet-stream" subtype is used to indicate that a body contains arbitrary binary data.
        }

        return $response->withHeader('Content-Description', 'File Transfer')
                        ->withHeader('Content-Type', $mimeType)
                        ->withHeader('Content-Transfer-Encoding', 'binary')
                        // ->withHeader('Content-Disposition', 'attachment; filename="' . $fileName . '"') // enable this to force browser to download the file
                        ->withBody($stream); // all stream contents will be sent to the response
    }

    public function upload(Request $request, Response $response, array $args): Response
    {
        $this->requireAdminRole();

        // Check if file content is available
        if (!is_uploaded_file($_FILES['file']['tmp_name'])) {
            throw new BadRequestException("No file uploaded");
        }

        // Prepare
        $fs = $this->app->fileSystem();
        $objectId = $args['objectId'];
        $tmp_name = $_FILES['file']['tmp_name'];

        $fileObject = $this->app->getModel()->getConceptByLabel('FileObject')->makeAtom($objectId);
        if (!$fileObject->exists()) {
            throw new NotFoundException("Resource not found");
        }
        $filePath = $fileObject->getLinks('filePath[FileObject*FilePath]')[0]->tgt()->getId();
        
        // Check if filePath exists
        if (!$fs->fileExists($filePath)) {
            throw new NotFoundException("File not found: '{$filePath}'");
        }
        
        $stream = fopen($tmp_name, 'r+');
        $fs->writeStream($filePath, $stream);
        if (is_resource($stream)) {
            fclose($stream);
        }

        $this->app->userLog()->notice("File object updated with new content");

        // Output
        return $response->withJson(
            [ 'notifications' => $this->app->userLog()->getAll()
            ],
            200,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES
        );
    }
}
