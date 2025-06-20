<?php

namespace SemanticTreehouse\Message;

class NewIssueMessage extends BaseAsync
{
    public function __construct(public string $issueId)
    {
    }
}
