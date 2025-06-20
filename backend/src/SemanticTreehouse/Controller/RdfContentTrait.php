<?php

namespace SemanticTreehouse\Controller;

use EasyRdf\Format;
use EasyRdf\Graph;
use Negotiation\Negotiator;
use SemanticTreehouse\Exception\BadRequestException;
use Slim\Http\Request;
use Slim\Http\Response;

trait RdfContentTrait
{
    protected function rdfContentNegotiation(Request $request): Format
    {
        // Format parameter takes precedence over request header
        $acceptHeader = $request->getParam('format') ?? $request->getHeaderLine('Accept');
        
        return $this->getResponseFormat($acceptHeader);
    }

    protected function serializeGraph(Graph $graph, Response $response, ?Format $format = null, string $filename = 'download'): Response
    {
        $format ??= Format::getFormat('turtle');

        return match ($format->getDefaultMimeType()) {
            'text/html'     => $response->withHeader('Content-Type', 'text/html')->write($graph->dump('html')),
            'text/plain'    => $response->withHeader('Content-Type', 'text/plain')->write($graph->dump('text')),
            default         => $response
                                    ->withHeader('Content-Type', $format->getDefaultMimeType())
                                    ->withHeader('Content-Disposition', "attachment; filename=\"{$filename}.{$format->getDefaultExtension()}\"")
                                    ->write($graph->serialise($format))
        };
    }

    /**
     * Perform content negotiation based on accept header parameter and return a response format
     *
     * @param string $acceptHeader A HTTP accept header string
     * @return \EasyRdf\Format
     */
    private function getResponseFormat(string $acceptHeader): Format
    {
        if (empty($acceptHeader)) {
            $acceptHeader = 'text/html'; // default format
        }

        // Try to get format directly, without using negotiator
        try {
            return Format::getFormat($acceptHeader);
        } catch (\EasyRdf\Exception $e) {
            // not found, continue using negotiator
        }

        $contentNegotiator = new Negotiator();
        /** @var \Negotiation\Accept[] $mediaTypes */
        $mediaTypes = $contentNegotiator->getOrderedElements($acceptHeader);

        $easyRdf_Format = null;
        foreach ($mediaTypes as $mediaType) {
            try {
                $value = $mediaType->getValue(); // @phan-suppress-current-line PhanUndeclaredMethod
                $easyRdf_Format = Format::getFormat($value);
                break;
            } catch (\EasyRdf\Exception $e) {
                // unsupported mediaType, check next.
            }
        }

        if ($easyRdf_Format === null) {
            throw new BadRequestException("No supported formats in accept header '{$acceptHeader}'. Supported: " . Format::getHttpAcceptHeader());
        }
        return $easyRdf_Format;
    }
}
