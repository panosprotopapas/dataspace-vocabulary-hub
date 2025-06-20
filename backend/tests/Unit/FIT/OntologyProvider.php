<?php

declare(strict_types=1);

namespace Tests\Unit\FIT;

use Exception;

class OntologyProvider
{
    public static string $dir = './resources/ontologies';
    public static array $ontologyFiles = [
        'setu.ttl',
        'test.ttl',
        '1021-recursion-issue.ttl',
    ];

    public function getFilePaths(): array
    {
        $directory = $this->resolvePath();
        return array_map(
            fn ($filePath) => [$directory . DIRECTORY_SEPARATOR . $filePath],
            self::$ontologyFiles
        );
    }

    protected function resolvePath(): string
    {
        $path = realpath(__DIR__ . DIRECTORY_SEPARATOR . self::$dir);

        if ($path === false) {
            throw new Exception("Cannot resolve directory path '" . self::$dir . "'");
        }

        return $path;
    }
}
