<?php

it('takes an Alpine tooltip, left out when null', function (string $component) {
    $template = "<x-kit::{$component} :x-tooltip.raw=\"\$text\" />";

    expect(renderBlade($template, ['text' => 'Since "2" days']))->toContain('x-tooltip.raw="Since &quot;2&quot; days"')
        ->and(renderBlade($template, ['text' => null]))->not->toContain('tooltip');
})->with(['button', 'button.copy', 'tag', 'select', 'field', 'field.inline']);

it('lets the copy button follow its copied state', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::button.copy copy="secret" x-tooltip="{ content: copied ? {{ Js::from('Copied!') }} : {{ Js::from('Copy') }} }" />
        BLADE);

    expect($html)
        ->toContain("x-tooltip=\"{ content: copied ? 'Copied!' : 'Copy' }\"")
        ->toContain("this.copy('secret')");
});
