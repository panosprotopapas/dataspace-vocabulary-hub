<?php

namespace SemanticTreehouse\Command\Messenger;

use SemanticTreehouse\Message\TestMessage;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\Messenger\MessageBusInterface;

#[AsCommand('messenger:dispatch-test-message', description: 'Dispatch a test message to the message bus')]
class DispatchTestMessage extends Command
{
    public function __construct(private MessageBusInterface $bus)
    {
        parent::__construct();
    }
    
    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        
        $this->bus->dispatch(new TestMessage('Hello from Symfony console command'));
        
        $io->success('Message dispatched');
        
        return Command::SUCCESS;
    }
}
