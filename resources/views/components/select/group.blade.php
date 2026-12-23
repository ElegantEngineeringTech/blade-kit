@blaze(fold: true)

@props([
    'size' => 'md',
    'color' => 'white',
    'variant' => 'solid',
])

<div {{ $attributes->class(['el-select el-color el-size el-text el-bg el-ring el-border el-shadow']) }} data-size="{{ $size }}"
    data-color="{{ $color }}" data-variant="{{ $variant }}">
    {{ $slot }}
</div>
