@props([
    'color' => 'sky',
    'variant' => 'light',
    'size' => 'lg',
])

<div {{ $attributes->class(['el-alert el-color el-size el-text el-bg el-ring el-border el-shadow']) }}
    data-color="{{ $color }}" data-variant="{{ $variant }}" data-size="{{ $size }}">
    {{ $slot }}
</div>
