<?php

namespace SemanticTreehouse\MessageHandler;

use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;
use Symfony\Component\Mime\Email;

#[AsMessageHandler]
class EmailHandler
{
    public function __construct(private MailerInterface $mailer)
    {
    }

    public function __invoke(Email $email): void
    {
        $this->mailer->send($email);
    }
}
