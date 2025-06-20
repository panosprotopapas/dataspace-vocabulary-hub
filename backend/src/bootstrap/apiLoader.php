<?php

foreach (glob(__DIR__ . '/../api/*.php') as $filepath) {
    require_once($filepath);
}
