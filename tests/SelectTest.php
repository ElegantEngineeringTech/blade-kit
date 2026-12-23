<?php

it('renders a bare select', function () {
    expect(renderBlade('<x-kit::select name="country" disabled><option>France</option></x-kit::select>'))
        ->toStartWith('<select class="el-select ')
        ->toContain('name="country"')
        ->toContain('data-size="md" data-color="white" data-variant="solid"')
        ->toContain('disabled');
});

it('renders an icon and the select directly in the group', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::select.group size="sm" class="rounded-md">
            <x-kit::select.icon class="opacity-50">I</x-kit::select.icon>
            <select name="country"><option>France</option></select>
        </x-kit::select.group>
        BLADE);

    expect($html)
        ->toStartWith('<div class="el-select ')
        ->toContain('rounded-md" data-size="sm" data-color="white" data-variant="solid"')
        // No wrapper: the css needs both to be children of the group
        ->toMatch('/"solid"> ?<span class="el-select-icon el-icon opacity-50"> ?I ?<\/span><select name="country"><option>France<\/option><\/select><\/div>$/');
});
