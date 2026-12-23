<?php

it('renders its parts in the order they are written', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::tag color="sky" class="rounded-md">
            <x-kit::tag.icon>L</x-kit::tag.icon>
            <x-kit::tag.content class="truncate">Paid</x-kit::tag.content>
            <x-kit::tag.icon class="opacity-50">R</x-kit::tag.icon>
        </x-kit::tag>
        BLADE);

    expect($html)
        ->toStartWith('<span class="el-tag ')
        ->toContain('data-size="2xs" data-color="sky" data-variant="solid"')
        ->toContain(
            '<span class="el-tag-icon el-icon">L</span>'
            .'<span class="el-tag-content truncate">Paid</span>'
            .'<span class="el-tag-icon el-icon opacity-50">R</span>'
        );
});

it('renders as another element, with its attributes', function () {
    expect(renderBlade('<x-kit::tag tag="a" href="/tags" />'))
        ->toStartWith('<a ')
        ->toContain('href="/tags"')
        ->toEndWith('</a>');
});
