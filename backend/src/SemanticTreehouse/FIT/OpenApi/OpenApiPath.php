<?php

namespace SemanticTreehouse\FIT\OpenApi;

class OpenApiPath
{
    // TODO Guideline (Logius Nederlandse API Strategie) API-57 Return full version number in a response header. eg. 'API-Version': '1.0.2'
    // TODO Guideline API-54 Use plural nouns, need a pluralise method or manual field.
    public static function createGetPath(string $resourceTypeName)
    {
        return [
            'get' => [
                'tags' => [$resourceTypeName],
                'summary' => "Retrieve a resource of type {$resourceTypeName} by id.",
                'description' => "Retrieve a resource of type {$resourceTypeName} by id.",
                'parameters' => [
                    [
                        'name' => 'resourceId',
                        'in' => 'path',
                        'required' => true,
                        'schema' => [
                            'type' => 'string'
                        ]
                    ]
                ],
                'responses' => [
                    '200' => [
                        'description' => 'Successful operation.',
                        'content' => ['application/json' => [
                            'schema' => ['$ref' => "#/components/schemas/{$resourceTypeName}"]
                        ]]
                    ],
                    '400' => ['description' => 'Bad Request'],
                    '401' => ['description' => 'Unauthorised'],
                    '404' => ['description' => 'Resource not found'],
                    '415' => ['description' => 'Unsupported Media Type']
                ]
            ]
        ];
    }

    public static function createPostPath(string $resourceTypeName)
    {
        return [
            'post' => [
                'tags' => [$resourceTypeName],
                'summary' => "Create a resource of type {$resourceTypeName}.",
                'description' => "Create a resource of type {$resourceTypeName}.",
                'requestBody' => [
                    'content' => [
                        'application/json' => [
                            'schema' => [
                                '$ref' => "#/components/schemas/{$resourceTypeName}"
                            ]
                        ]
                    ],
                    'required' => true
                ],
                'responses' => [
                    '200' => [
                        'description' => 'Successfully created the resource.',
                        'content' => [
                            'application/json' => [
                                'schema' => [
                                    '$ref' => "#/components/schemas/{$resourceTypeName}"
                                ]
                            ]
                        ]
                    ],
                    '400' => ['description' => 'Bad Request'],
                    '401' => ['description' => 'Unauthorised'],
                    '415' => ['description' => 'Unsupported Media Type']
                ]
            ]
        ];
    }
    
    public static function createPutPath(string $resourceTypeName)
    {
        return [
            'put' => [
                'tags' => [$resourceTypeName],
                'summary' => "Fully update a resource of type {$resourceTypeName} or create it if it does not exist.",
                'description' => "Fully update a resource of type {$resourceTypeName} or create it if it does not exist.",
                'parameters' => [
                    [
                        'name' => 'resourceId',
                        'in' => 'path',
                        'required' => true,
                        'schema' => [
                            'type' => 'string'
                        ]
                    ]
                ],
                'requestBody' => [
                    'content' => [
                        'application/json' => [
                            'schema' => [
                                '$ref' => "#/components/schemas/{$resourceTypeName}"
                            ]
                        ]
                    ]
                ],
                'responses' => [
                    '200' => [
                        'description' => 'Successfully updated (or created) the resource.',
                        'content' =>
                        [
                            'application/json' => [
                                'schema' => ['$ref' => "#/components/schemas/{$resourceTypeName}"]
                            ]
                        ]
                    ],
                    '400' => ['description' => 'Bad Request'],
                    '401' => ['description' => 'Unauthorised'],
                    '415' => ['description' => 'Unsupported Media Type']
                ]
            ]
        ];
    }
}
