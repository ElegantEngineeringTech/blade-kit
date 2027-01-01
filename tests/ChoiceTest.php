<?php

it('renders a choice list with choice.control and trailing content', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::choice class="rounded-lg bg-white ring-1 ring-gray-200">
            <x-kit::choice.item>
                <x-kit::choice.control>
                    <x-kit::radio name="contract" value="acme" checked />
                    <x-kit::choice.content>
                        <x-kit::choice.label>Acme - FR</x-kit::choice.label>
                        <x-kit::choice.help>Client contract</x-kit::choice.help>
                    </x-kit::choice.content>
                </x-kit::choice.control>
                <button type="button">Preview</button>
            </x-kit::choice.item>
        </x-kit::choice>
        BLADE);

    expect($html)
        ->toStartWith('<div class="el-choice el-color el-size rounded-lg bg-white ring-1 ring-gray-200" data-size="md" data-color="black">')
        ->toContain('<div class="el-choice-item">')
        ->toContain('<label class="el-choice-control">')
        ->toContain('<span class="el-choice-content">')
        ->toContain('<span class="el-choice-label">Acme - FR</span>')
        ->toContain('<span class="el-choice-help">Client contract</span>')
        ->toContain('</label><button type="button">Preview</button></div>');
});

it('renders choice.label as a label when for is given, and as a span otherwise', function () {
    expect(renderBlade('<x-kit::choice.label for="a">Label</x-kit::choice.label>'))
        ->toBe('<label for="a" class="el-choice-label">Label</label>');

    expect(renderBlade('<x-kit::choice.label>Label</x-kit::choice.label>'))
        ->toBe('<span class="el-choice-label">Label</span>');

    expect(renderBlade('<x-kit::choice.label tag="p">Custom</x-kit::choice.label>'))
        ->toBe('<p class="el-choice-label">Custom</p>');
});

it('supports custom tags, sizes and colors on choice and choice.item', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::choice tag="ul" size="lg" color="sky">
            <x-kit::choice.item tag="label" color="rose">
                <x-kit::radio name="plan" value="pro" />
                <x-kit::choice.content>
                    <x-kit::choice.label>Pro</x-kit::choice.label>
                </x-kit::choice.content>
            </x-kit::choice.item>
        </x-kit::choice>
        BLADE);

    expect($html)
        ->toStartWith('<ul class="el-choice el-color el-size" data-size="lg" data-color="sky">')
        ->toContain('<label data-color="rose" class="el-choice-item el-color">')
        ->toEndWith('</ul>');
});
