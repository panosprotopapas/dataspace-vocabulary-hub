<?php

namespace SemanticTreehouse\EValidator\Response;

readonly class ValidationResponse
{
    /**
     * Allowed flags and their mapping to the values as supported in ValidationResponse for UI
     * @return array<string, string> mapping of log levels to Enum Error levels.
     */
    public static function mappingLogLevels(): array
    {
        return [
            'fatal' => ErrorLevel::Error->value,     // added because of use in known schematron files
            'emergency' => ErrorLevel::Error->value,     // RFC 5424 log level 0
            'alert' => ErrorLevel::Error->value,     // RFC 5424 log level 1
            'critical' => ErrorLevel::Error->value,     // RFC 5424 log level 2
            'error' => ErrorLevel::Error->value,     // RFC 5424 log level 3
            'warning' => ErrorLevel::Warning->value,   // RFC 5424 log level 4
            'notice' => ErrorLevel::Notice->value,    // RFC 5424 log level 5
            'informational' => ErrorLevel::Info->value,      // RFC 5424 log level 6
            'info' => ErrorLevel::Info->value,      // alternative for 'informational'
            'debug' => ErrorLevel::Debug->value,      // RFC 5424 log level 7
        ];
    }

    /**
     * Flag severity for every allowed flag
     */
    public const array FLAG_SEVERITY = [
        'fatal' => 9,
        'emergency' => 8,
        'alert' => 7,
        'critical' => 6,
        'error' => 5,
        'warning' => 4,
        'notice' => 3,
        'informational' => 2,
        'info' => 1,
        'debug' => 0
    ];

    /**
     * @param ?bool $isSyntaxValid Whether the message is syntactically well-formed. A value of null indicates that syntax has not been validated.
     * @param ?bool $isSchemaValid Whether the message adheres to the given schema(s). A value of null indicates that schema adherence has not been validated.
     * @param ?bool $areBusinessRulesValid Whether the message adheres to the given business rule(s). A value of null indicates that business rule adherence has not been checked.
     * @param array<string, list<FormatError>> $syntaxErrors The specific syntax errors, if applicable. Key is value of ErrorLevel enum (phan doesn't recognize value-of<> correctly).
     * @param array<string, list<FormatError>> $schemaErrors The specific schema errors, if applicable. Key is value of ErrorLevel enum.
     * @param array<string, list<array<string, string>>> $businessRulesReport The business rule report, if applicable. Not yet supported for JSON.
     * @param array $svrlReports
     * @param ?array<string, mixed> $originalRequest The request made to the external validator.
     */
    public function __construct(
        public ?bool $isSyntaxValid,
        public ?bool $isSchemaValid,
        public ?bool $areBusinessRulesValid,
        public array $syntaxErrors,
        public array $schemaErrors,
        public array $businessRulesReport,
        public array $svrlReports,
        public ?array $originalRequest = null,
    ) {
    }

    public function toArray(): array
    {
        $syntax_errors = [];
        foreach ($this->syntaxErrors as $level => $error) {
            $syntax_errors[$level] = array_map(fn($e) => $e->toArray(), $error);
        }

        $schema_errors = [];
        foreach ($this->schemaErrors as $level => $error) {
            $schema_errors[$level] = array_map(fn($e) => $e->toArray(), $error);
        }

        $business_rules_report = [];
        foreach ($this->businessRulesReport as $level => $report) {
            $business_rules_report[$level] = $report;
        }

        return [
            'syntax_valid' => $this->isSyntaxValid,
            'schema_valid' => $this->isSchemaValid,
            'business_rules_valid' => $this->areBusinessRulesValid,
            'syntax_errors' => $syntax_errors,
            'schema_errors' => $schema_errors,
            'business_rules_report' => $business_rules_report,
            'svrl_reports' => $this->svrlReports,
            'original_request' => $this->originalRequest,
        ];
    }
}
