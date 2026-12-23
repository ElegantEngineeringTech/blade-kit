<?php

it('renders what is around the input in the order it is written', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::input size="sm" class="rounded-md">
            <x-kit::tag><x-kit::tag.content>EUR</x-kit::tag.content></x-kit::tag>
            <x-kit::input.icon class="opacity-50">L</x-kit::input.icon>
            <input type="number" />
            <x-kit::input.icon>R</x-kit::input.icon>
        </x-kit::input>
        BLADE);

    expect($html)
        ->toStartWith('<div class="el-input ')
        ->toContain('rounded-md" data-size="sm" data-color="white" data-variant="solid"')
        // No wrapper: the css needs the icons right next to the input
        ->toMatch('/<\/span><span class="el-input-icon el-icon opacity-50"> ?L ?<\/span><input type="number" \/><span class="el-input-icon el-icon"> ?R ?<\/span><\/div>$/');
});

it('renders a bare input', function () {
    expect(renderBlade('<x-kit::input.base name="email" disabled />'))
        ->toStartWith('<input class="el-input ')
        ->toContain('name="email"')
        ->toContain('data-size="md"')
        ->toContain('disabled');
});
