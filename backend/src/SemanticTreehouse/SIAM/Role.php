<?php

namespace SemanticTreehouse\SIAM;

enum Role: string
{
    case User = 'User';
    case Reviewer = 'Reviewer';
    case Maintainer = 'Beheerder';
    case AccountManager = 'Account_32_manager';
    case Administrator = 'Administrator';
}
