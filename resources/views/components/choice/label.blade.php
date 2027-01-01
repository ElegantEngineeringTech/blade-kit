@blaze(fold: true)

@props([
    'tag' => null,
    'for' => null,
])

@php
    $tag ??= $for ? 'label' : 'span';
@endphp

{{-- blade-formatter-disable --}}
<{{ $tag }} {{ $attributes->class(['el-choice-label'])->merge(['for' => $for]) }}>{{ $slot }}</{{ $tag }}>
{{-- blade-formatter-enable --}}
