@props([
    'size' => 'md',
    'color' => 'white',
    'variant' => 'solid',
])

<div {{ $attributes->class(['el-input el-text el-bg el-border el-ring']) }} data-size="{{ $size }}"
    data-color="{{ $color }}" data-variant="{{ $variant }}">
    {{ $slot }}
</div>
