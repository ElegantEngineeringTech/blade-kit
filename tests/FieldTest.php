<?php

use Illuminate\Support\MessageBag;
use Illuminate\Support\ViewErrorBag;

it('renders its parts in the order they are written', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::field class="max-w-sm">
            <x-kit::field.label for="email">Email</x-kit::field.label>
            <input id="email" />
            <x-kit::field.help>Never shared</x-kit::field.help>
        </x-kit::field>
        BLADE);

    expect($html)
        ->toStartWith('<div class="flex flex-col gap-1.5 max-w-sm">')
        ->toMatch('/<label class="[^"]+" for="email"> Email <\/label><input id="email" \/><p class="[^"]+"> Never shared <\/p>/');
});

it('groups the texts of an inline field beside the control', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::field.inline>
            <x-kit::field.content class="pr-4">
                <x-kit::field.label for="public">Public</x-kit::field.label>
            </x-kit::field.content>
            <input id="public" />
        </x-kit::field.inline>
        BLADE);

    expect($html)
        ->toStartWith('<div class="flex items-start gap-1.5"><div class="mr-auto pr-4"><label ')
        ->toContain('</label></div><input id="public" /></div>');
});

it('renders the first error of the field it is given, if any', function (string $field, string $expected) {
    view()->share('errors', (new ViewErrorBag)->put('default', new MessageBag([
        'email' => ['Already taken', 'Too long'],
    ])));

    $html = renderBlade('<x-kit::field.error :error="$field" />', ['field' => $field]);

    expect(trim(strip_tags($html)))->toBe($expected);
})->with([['email', 'Already taken'], ['name', '']]);
