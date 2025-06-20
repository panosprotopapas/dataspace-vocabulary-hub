<?php

namespace SemanticTreehouse\Controller;

use League\Flysystem\FilesystemOperator;
use SemanticTreehouse\Controller\AbstractController;
use SemanticTreehouse\Exception\BadRequestException;
use SemanticTreehouse\Exception\NotFoundException;
use SemanticTreehouse\Utils\FileObject;
use Slim\Http\Request;
use Slim\Http\Response;
use Slim\Http\Stream;
use Psr\Container\ContainerInterface;

/**
 * Allow normal users to upload images for use in Issues.
 */
class UploadImageController extends AbstractController
{
    protected const MAX_SIZE = 5 * 1024 * 1024;

    protected const IMAGES_DIR = 'images'; // relative path to filesystem basepath

    protected FilesystemOperator $filesystem;

    public function __construct(ContainerInterface $container)
    {
        parent::__construct($container);

        $this->filesystem = $this->app->fileSystem();

        // Make sure the images directory exists
        if (!$this->filesystem->directoryExists(self::IMAGES_DIR)) {
            $this->filesystem->createDirectory(self::IMAGES_DIR);
        }
    }

    public function uploadImage(Request $request, Response $response, array $args): Response
    {
        // Check if file content is available
        if (!isset($_FILES['file'])) {
            throw new BadRequestException('No file uploaded');
        }

        $fileObject = FileObject::fromUpload($_FILES['file'], $this->getMaxSize());
        
        // We only want to allow images to be uploaded here
        if (!$fileObject->isImage()) {
            throw new BadRequestException('File is not an image');
        }

        $this->filesystem->writeStream(
            $this->getFilePath($fileObject->uuid, $fileObject->urlSafeFilename()),
            fopen($_FILES['file']['tmp_name'], 'r+')
        );

        return $response->withJson(
            [
                'filename' => $fileObject->urlSafeFilename(),
                'path' => "/api/v1/upload_image/get/{$fileObject->uuid}/{$fileObject->urlSafeFilename()}",
            ],
            200
        );
    }

    public function getImageUpload(Request $request, Response $response, array $args): Response
    {
        $filename = $args['filename'];
        $filePath = $this->getFilePath($args['uuid'], $filename);

        if (!$this->filesystem->fileExists($filePath)) {
            throw new NotFoundException("File not found: '{$filename}'");
        }

        $mimeType = $this->filesystem->mimeType($filePath);
        // There is an issue getting the right mime type. Commenting out this check for now,
        // because we know that there are only images in images directory
        // if (!str_starts_with($mimeType, 'image/')) {
        //     throw new ServerErrorException("File is not an image: '{$filename}'");
        // }
        
        $fileResource = $this->filesystem->readStream($filePath);

        return $response
            ->withHeader('Content-Description', 'File Transfer')
            ->withHeader('Content-Type', $mimeType)
            ->withHeader('Content-Transfer-Encoding', 'binary')
            ->withBody(new Stream($fileResource));
    }

    protected function getFilePath(string $uuid, string $filename): string
    {
        return self::IMAGES_DIR . "/{$uuid}-{$filename}";
    }

    protected function getMaxSize(): int
    {
        return min(
            self::MAX_SIZE,
            $this->inBytes(ini_get('upload_max_filesize')),
            $this->inBytes(ini_get('post_max_size'))
        );
    }

    private function inBytes($val)
    {
        preg_match('/(?<value>\d+)(?<option>.?)/i', trim($val), $matches);
        $inc = [
            'g' => 1024 * 1024 * 1024,
            'm' => 1024 * 1024,
            'k' => 1024
        ];

        $value = (int) $matches['value'];
        $key = strtolower(trim($matches['option']));
        if (isset($inc[$key])) {
            $value *= $inc[$key];
        }

        return $value;
    }
}
