<?php

namespace SemanticTreehouse\Logging;

use Monolog\Utils;
use Monolog\Formatter\FormatterInterface;

/**
 * Class GoogleErrorReportingFormatter
 *
 * Serializes a log message for Google Cloud Error Reporting
 * See: https://cloud.google.com/error-reporting/docs/formatting-error-messages
 *
 *
 * @author Michiel Stornebrink <https://github.com/Michiel-s>
 */
class GoogleErrorReportingFormatter implements FormatterInterface
{
    /**
     * An identifier of the service, such as the name of the executable, job, or Google App Engine service name.
     * This field is expected to have a low number of values that are relatively stable over time,
     * as opposed to version, which can be changed whenever new code is deployed.
     */
    protected string $service;

    /**
     * Represents the source code version that the developer provided, which could represent a version label
     * or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.
     */
    protected string $version;

    public function __construct(string $service, string $version)
    {
        if (!function_exists('json_encode')) {
            throw new \RuntimeException('PHP\'s json extension is required to use ' . get_class());
        }

        $this->service = $service;
        $this->version = $version;
    }

    /*
    {
        "eventTime": string,
        "serviceContext": {
            "service": string,     // Required.
            "version": string
        },
        "message": string,       // Required. Should contain the full exception message, including the stack trace.
        "@type": string          // Optional. Review "Specifying @type" section above.
        "context": {
            "httpRequest": {
                "method": string,
                "url": string,
                "userAgent": string,
                "referrer": string,
                "responseStatusCode": number,
                "remoteIp": string
            },
            "user": string,
            "reportLocation": {    // Required if no stack trace is provided.
                "filePath": string,
                "lineNumber": number,
                "functionName": string
            }
        }
    }
     */
    public function format(array $record): string
    {
        $errorEvent = [
            "eventTime" => $record['datetime']->getTimestamp(),
            "@type" => "type.googleapis.com/google.devtools.clouderrorreporting.v1beta1.ReportedErrorEvent", // See: https://cloud.google.com/error-reporting/docs/formatting-error-messages#@type
            "message" => $record['message'],
            "serviceContext" => [
                "service" => $this->service,
                "version" => $this->version
            ],
            "context" => [
                // These are not according the google error reporting spec
                "level" => $record['level'],
                "level_name" => $record['level_name'],
                "channel" => $record['channel'],
                "context" => $record['context'],
                "extra" => $record['extra']
            ]
        ];

        return Utils::jsonEncode($errorEvent) . "\n"; // append newline is needed, otherwise the log is not written to stdout/stderr
    }

    public function formatBatch(array $records): string
    {
        $message = '';
        foreach ($records as $record) {
            $message .= $this->format($record);
        }

        return $message;
    }
}
