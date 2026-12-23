<?php

use Elegantly\Kit\Tests\TestCase;
use Illuminate\Support\Facades\Blade;

uses(TestCase::class)->in(__DIR__);

/** Renders a template with its whitespace collapsed, to compare it more easily. */
function renderBlade(string $template, array $data = []): string
{
    return preg_replace(['/\s+/', '/> </'], [' ', '><'], trim(Blade::render($template, $data)));
}
