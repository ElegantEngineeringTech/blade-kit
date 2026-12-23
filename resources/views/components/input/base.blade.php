@blaze(fold: true, safe: ['color'])

@props([
    'size' => 'md',
    'color' => null,
    'variant' => 'solid',
    'disabled' => false,
])

<input {{ $attributes->class(['el-input el-color el-size el-text el-bg el-ring el-border el-shadow']) }} data-color="{{ $color }}"
    data-variant="{{ $variant }}" data-size="{{ $size }}" @disabled($disabled) />
