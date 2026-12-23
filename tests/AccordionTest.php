<?php

it('renders its button and its content', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::accordion class="w-full">
            <x-kit::accordion.button>
                <x-kit::button.content>Shipping</x-kit::button.content>
            </x-kit::accordion.button>
            <x-kit::accordion.content>2 days</x-kit::accordion.content>
        </x-kit::accordion>
        BLADE);

    expect($html)
        ->toStartWith('<div class="el-accordion w-full"')
        ->toContain('expanded: false')
        ->toContain('<span class="el-button-content">Shipping</span>')
        ->toContain('x-bind:aria-expanded="expanded"')
        ->toContain('x-show="expanded"')
        ->toContain('<div > 2 days </div>');
});

it('starts expanded when asked to', function () {
    expect(renderBlade('<x-kit::accordion expanded />'))->toContain('expanded: true');
});

it('puts the attributes of the content on its inner element', function () {
    // Padding on the element that collapses would stay visible while closed
    expect(renderBlade('<x-kit::accordion.content class="px-3 pb-3">2 days</x-kit::accordion.content>'))
        ->toContain('class="el-accordion-content"')
        ->toContain('<div class="px-3 pb-3">');
});
