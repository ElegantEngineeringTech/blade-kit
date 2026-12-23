<?php

it('renders its parts in the order they are written', function () {
    $html = renderBlade(<<<'BLADE'
        <x-kit::alert color="rose" class="rounded-md">
            <x-kit::alert.icon class="opacity-50">!</x-kit::alert.icon>
            <x-kit::alert.content class="truncate">Payment failed</x-kit::alert.content>
            <x-kit::button size="xs"><x-kit::button.content>Retry</x-kit::button.content></x-kit::button>
        </x-kit::alert>
        BLADE);

    expect($html)
        ->toStartWith('<div class="el-alert ')
        ->toContain('rounded-md" data-color="rose" data-variant="light" data-size="lg"')
        ->toContain(
            '<span class="el-alert-icon el-icon opacity-50">!</span>'
            .'<div class="el-alert-content truncate">Payment failed</div>'
            .'<button class="el-button '
        );
});
