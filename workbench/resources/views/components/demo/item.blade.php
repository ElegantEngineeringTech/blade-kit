@props([
    'label',
])

{{-- One labelled variant inside a section preview. --}}
<div {{ $attributes->class(['flex flex-col items-center gap-2']) }}>
    {{ $slot }}
    <span class="font-mono text-xs text-gray-500">{{ $label }}</span>
</div>
