<?php

namespace SemanticTreehouse\MessageHandler;

use SemanticTreehouse\Message\TestMessage;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;

#[AsMessageHandler]
class TestMessageHandler
{
    public function __invoke(TestMessage $message)
    {
        dump("TODO handle test message {$message->name}");
    }
}
