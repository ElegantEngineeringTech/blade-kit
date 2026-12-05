@props([
    'title',
    'description' => null,
])

@php
    $id = str($title)->slug();
@endphp

{{-- A titled block on a component page. Attributes (e.g. class) go to the preview panel. --}}
<section id="{{ $id }}" class="scroll-mt-6">
    <h2 class="font-semibold">
        <a href="#{{ $id }}" class="hover:underline">{{ $title }}</a>
    </h2>

    @if ($description)
        <p class="mt-1 text-sm text-gray-600">{{ $description }}</p>
    @endif

    <div {{ $attributes->class(['mt-3 flex flex-wrap items-end gap-3 rounded-xl border border-gray-200 bg-white p-6']) }}>
        {{ $slot }}
    </div>
</section>
