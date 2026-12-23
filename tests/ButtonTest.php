<?php

it('renders its parts in the order they are written', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::button>
            <x-kit::button.icon>L</x-kit::button.icon>
            <x-kit::button.content class="truncate">Save</x-kit::button.content>
            <x-kit::button.icon class="ml-auto">R</x-kit::button.icon>
        </x-kit::button>
        BLADE);

    expect($html)
        ->toStartWith('<button class="el-button ')
        ->toContain('type="button"')
        ->toContain(
            '<span class="el-button-icon el-icon">L</span>'
            .'<span class="el-button-content truncate">Save</span>'
            .'<span class="el-button-icon el-icon ml-auto">R</span>'
        );
});

it('is white by default, and transparent as an accordion header', function () {
    expect(renderBlade('<x-kit::button />'))->toContain('data-color="white"')
        ->and(renderBlade('<x-kit::button color="sky" />'))->toContain('data-color="sky"')
        ->and(renderBlade('<x-kit::button.copy copy="secret" />'))->toContain('data-color="white"')
        ->and(renderBlade('<x-kit::accordion.button />'))->toContain('data-color="transparent"')
        ->and(renderBlade('<x-kit::accordion.button color="sky" />'))->toContain('data-color="sky"');
});

it('only defaults to type button on a button tag', function () {
    expect(renderBlade('<x-kit::button type="submit" />'))->toContain('type="submit"')
        ->and(renderBlade('<x-kit::button tag="a" href="/" />'))->toStartWith('<a ')->not->toContain('type=');
});

it('defaults to black once checked on a label', function () {
    expect(renderBlade('<x-kit::button tag="label" />'))->toContain('data-color-checked="black"')
        ->and(renderBlade('<x-kit::button tag="label" color-checked="sky" />'))->toContain('data-color-checked="sky"')
        ->and(renderBlade('<x-kit::button />'))->not->toContain('data-color-checked');
});

it('wires the loading state to wire:target', function () {
    expect(renderBlade('<x-kit::button wire:target="save" />'))
        ->toContain('wire:loading.attr="disabled"')
        ->toContain('wire:loading.attr.busy="aria-busy"')
        ->toContain('wire:loading.class="el-loading"')
        ->and(renderBlade('<x-kit::button />'))->not->toContain('wire:loading');
});

it('hides the badge when there is nothing to count', function (?int $count, bool $visible) {
    $html = renderBlade('<x-kit::button.badge :count="$count" />', ['count' => $count]);

    expect(str_contains($html, 'el-button-badge'))->toBe($visible);
})->with([[null, false], [0, false], [1, true], [12, true]]);

it('renders the copy button with its parts', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::button.copy copy="secret">
            <x-kit::button.content>Copy</x-kit::button.content>
        </x-kit::button.copy>
        BLADE);

    expect($html)
        ->toContain("this.copy('secret')")
        ->toContain('<span class="el-button-content">Copy</span>');
});

it('renders both icons of the copy button and exposes its copied state', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::button.copy copy="secret">
            <x-kit::button.copy.icon class="ml-auto"><i>copy</i><i>check</i></x-kit::button.copy.icon>
        </x-kit::button.copy>
        BLADE);

    expect($html)
        ->toContain("['x-bind:data-copied']")
        ->toContain('<span class="el-button-icon el-button-copy-icon el-icon ml-auto"><i>copy</i><i>check</i></span>');
});
