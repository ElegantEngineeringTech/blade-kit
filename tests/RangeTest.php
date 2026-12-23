<?php

it('renders the container around its parts, in the order they are written', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::range color="emerald" class="rounded-full">
            <x-kit::range.input min="0" max="10" x-model="value" x-ref="input" />
            <x-kit::range.tooltip>
                <x-kit::range.tooltip.content class="rounded" />
            </x-kit::range.tooltip>
            <x-kit::range.progress />
        </x-kit::range>
        BLADE);

    expect($html)
        ->toStartWith('<div class="el-range el-color rounded-full" x-data="')
        ->toContain('x-modelable="value" data-color="emerald"')
        ->toMatch('/<input class="el-range-input el-color" [^>]*x-ref="input"[^>]*\/><div class="el-range-tooltip"/')
        ->toContain('<div class="el-range-tooltip-position"><div class="el-range-tooltip-content rounded"><span x-text="value"></span></div></div></div><div class="el-range-progress"');
});

it('renders the input on its own', function () {
    expect(renderBlade('<x-kit::range.input name="volume" min="0" max="10" disabled />'))
        ->toStartWith('<input class="el-range-input el-color" ')
        ->toContain('type="range" data-color="black"')
        ->toContain('name="volume"')
        ->toContain('disabled');
});
