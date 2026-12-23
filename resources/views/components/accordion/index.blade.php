@props(['expanded' => false])

{{-- `expanded` is available to everything in the slot --}}
<div {{ $attributes->class(['el-accordion']) }} x-data="{
    expanded: {{ Js::from($expanded) }},
}" x-id="['accordion']">
    {{ $slot }}
</div>
