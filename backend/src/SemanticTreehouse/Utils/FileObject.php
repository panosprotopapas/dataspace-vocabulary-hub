<?php

namespace SemanticTreehouse\Utils;

use SemanticTreehouse\Exception\BadRequestException;
use Ramsey\Uuid\Uuid;

class FileObject
{
    public string $filename;
    public string $uuid;
    public string $mimeType;

    protected function __construct(string $filename)
    {
        $this->filename = $filename;
        $this->uuid = str_replace('-', '', Uuid::uuid4()->toString()); // we remove hyphens
    }

    public static function fromUpload(array $fileUploadInfo, ?int $maxSize = null): self
    {
        if (
            (!is_null($maxSize) && $fileUploadInfo['size'] > $maxSize)
            || $fileUploadInfo['size'] === 0
        ) {
            throw new BadRequestException('File is too large, max ' . ini_get('upload_max_filesize'));
        }

        if ($fileUploadInfo['error'] !== UPLOAD_ERR_OK) {
            throw new BadRequestException('File upload error: ' . $fileUploadInfo['error']);
        }

        if (!is_uploaded_file($fileUploadInfo['tmp_name'])) {
            throw new BadRequestException('File upload invalid');
        }

        if (($mimeType = mime_content_type($fileUploadInfo['tmp_name'])) === false) {
            throw new BadRequestException('MIME type not detected');
        }

        $fileObject = new self($fileUploadInfo['name']);

        $fileObject->mimeType = $mimeType;

        return $fileObject;
    }

    public function isImage(): bool
    {
        return str_starts_with($this->mimeType, 'image/');
    }

    public function urlSafeFilename(): string
    {
        static $urlUnsafeChars = [" ", '"', "'", "&", "/", "\\", "?", "#"];
        return str_replace($urlUnsafeChars, '_', $this->filename);
    }
}
