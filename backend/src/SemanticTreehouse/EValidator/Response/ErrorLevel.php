<?php

namespace SemanticTreehouse\EValidator\Response;

enum ErrorLevel: string
{
    case Error = 'error';
    case Warning = 'warning';
    case Notice = 'notice';
    case Info = 'info';
    case Debug = 'debug';
}
