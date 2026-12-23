@props([
    'disabled' => false,
    'required' => false,
    'size' => 'md',
    'color' => 'white',
    'variant' => 'solid',
])

<select {{ $attributes->class(['el-select el-text el-bg el-ring']) }} data-size="{{ $size }}" data-color="{{ $color }}" data-variant="{{ $variant }}"
    @disabled($disabled) @required($required)>
    {{ $slot }}
</select>
