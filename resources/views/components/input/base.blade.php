@blaze()

@props([
    'size' => 'base',
    'color' => null,
    'variant' => 'solid',
    'disabled' => false,
])

<input {{ $attributes->class(['el-input el-text el-bg el-ring el-outline el-border']) }} data-color="{{ $color }}"
    data-variant="{{ $variant }}" data-size="{{ $size }}" @disabled($disabled) />
