<?php

namespace SemanticTreehouse\Utils;

use Exception;
use Parsedown;
use Psr\Log\LoggerInterface;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;
use Symfony\Component\DependencyInjection\Attribute\Autoconfigure;
use Symfony\Component\HttpKernel\KernelInterface;
use Symfony\Component\Messenger\MessageBusInterface;
use Symfony\Component\Mime\Address;
use Twig\Environment;

#[Autoconfigure(public: true)]
class EmailGenerator
{
    public function __construct(
        private KernelInterface $kernel,
        private Environment $twig,
        private MessageBusInterface $messageBus,
        private LoggerInterface $logger,
    ) {
    }

    public function testEmail(string $toEmail, string $toName)
    {
        $email = $this->create()
            ->to(new Address($toEmail, $toName))
            ->subject('Test Email')
            ->htmlTemplate('email/test.html.twig')
            ->context([
                'message' => 'Hello World',
            ]);

        $this->send($email);
    }

    /**
     * Generic send email function. This way we don't have to pass so many parameters for emails that
     * are only sent in 1 place.
     */
    public function sendEmail(
        string $toEmail,
        string $subject,
        string $template,
        array $context,
        bool $reply = false,
    ) {
        // Prepend subject with environment name
        $subject = ($_ENV['STH_ENV_NAME'] ?? "") . " | " . $subject;

        // Prepend subject with 'Re: ' to indicate a reply. E.g. used to notify about comments on an existing issue
        if ($reply) {
            $subject = "Re: " . $subject;
        }

        /**
         * Try-catch exceptions is needed here to prevent unwanted duplicated mails to be sent.
         * A situation where that might happen is the following:
         * 1. An event occurs (e.g. new issue is created). A message is put on the bus and handled asynchronous by the worker
         * 2. The async job is picked up by the worker and results in e.g. 100 emails that need to be sent
         * 3. The first 80 are send, then an exception occurs. This results in the async job not being processed succesfully. The job is scheduled for retry x times
         * 4. The job is picked up again, sends 80 emails, fails again and is scheduled for the next retry
         * 5. The first 80 recipients will keep getting an email for the same event as long as the job is retried
         * To prevent this, we'll catch and log exceptions
         */
        try {
            $email = $this->create()
                ->to($toEmail)
                ->subject($subject)
                ->htmlTemplate($template)
                ->context([
                    ...$this->defaultContext(),
                    ...$context,
                ]);
            $this->send($email);
        } catch (Exception $e) {
            $this->logger->warning("Failed to send email: " . $e->getMessage());
        }
    }

    private function create(): TemplatedEmail
    {
        return (new TemplatedEmail())
            ->from(new Address('noreply@semantic-treehouse.nl', 'Semantic Treehouse'));
    }

    private function defaultContext(): array
    {
        return [
            'unsubscribeUrl' => $_ENV['AMPERSAND_SERVER_URL'] . '/my-settings',
        ];
    }

    private function send(TemplatedEmail $email)
    {
        // Send to message bus for async sending
        $this->messageBus->dispatch($email);
    }

    /**
     * Don't send html markdown in emails out of safety. So parse as markdown, then strip tags.
     */
    public function sanitizeMarkdownForEmail(string $html): string
    {
        $parsedown = new Parsedown();
        $body = $parsedown->text($html);
        $body = strip_tags($body);
        $body = nl2br($body);
        return $body;
    }
}
