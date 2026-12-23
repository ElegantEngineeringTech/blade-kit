@blaze()

@props(['count' => 0])

@if ($count)
    <x-kit::badge :count="$count" :attributes="$attributes->class(['el-button-badge'])" />
@endif
