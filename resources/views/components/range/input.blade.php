@blaze(fold: true)

@props([
    'disabled' => false,
    'required' => false,
    'color' => 'black',
])

<input {{ $attributes->class(['el-range-input el-color']) }} type="range" data-color="{{ $color }}" @disabled($disabled)
    @required($required) />
