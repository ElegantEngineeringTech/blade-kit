@props([
    'title',
    'description' => null,
    'tags' => [],
])

@php
    $current = request()->route('component');
    $slugs = array_keys($demoComponents);
    $index = array_search($current, $slugs, true);
    $previous = $index > 0 ? $slugs[$index - 1] : null;
    $next = $slugs[$index + 1] ?? null;
@endphp

<x-demo.layout :title="$title">
    <div class="flex min-h-screen">

        <aside class="sticky top-0 hidden h-screen w-56 shrink-0 flex-col gap-4 overflow-y-auto border-r border-gray-200 p-3 md:flex">
            <a href="{{ route('blade.index') }}" class="flex items-center gap-2 px-3 py-2 font-semibold">
                <iconify-icon icon="lucide:arrow-left"></iconify-icon>
                Blade Kit
            </a>

            <nav class="flex flex-col gap-0.5">
                @foreach ($demoComponents as $slug => $name)
                    <x-kit::button tag="a" :href="route('blade.show', $slug)" size="sm"
                        :color="$slug === $current ? 'white' : 'transparent'" @class([
                            'w-full rounded-md',
                            'font-semibold shadow-sm ring-1 ring-inset' => $slug === $current,
                            'text-gray-600 hover:bg-gray-200/60 hover:text-gray-900' => $slug !== $current,
                        ])
                        :aria-current="$slug === $current ? 'page' : null">
                        <x-kit::button.content>{{ $name }}</x-kit::button.content>
                    </x-kit::button>
                @endforeach
            </nav>
        </aside>

        <main class="min-w-0 grow">

            {{-- Mobile navigation --}}
            <div class="flex items-center gap-2 border-b border-gray-200 p-3 md:hidden">
                <x-kit::button tag="a" :href="route('blade.index')" color="white" size="sm"
                    class="rounded-md ring-1 ring-inset" aria-label="All components">
                    <x-kit::button.icon>
                        <iconify-icon icon="lucide:arrow-left"></iconify-icon>
                    </x-kit::button.icon>
                </x-kit::button>

                <x-kit::select size="sm" class="grow rounded-md ring-1 ring-inset" aria-label="Component"
                    x-data x-on:change="window.location = $el.value">
                    @foreach ($demoComponents as $slug => $name)
                        <option value="{{ route('blade.show', $slug) }}" @selected($slug === $current)>{{ $name }}</option>
                    @endforeach
                </x-kit::select>
            </div>

            <header class="border-b border-gray-200 px-6 py-10">
                <div class="mx-auto max-w-5xl">
                    <h1 class="text-3xl font-bold tracking-tight">{{ $title }}</h1>

                    @if ($description)
                        <p class="mt-2 max-w-2xl text-gray-600">{{ $description }}</p>
                    @endif

                    @if ($tags)
                        <div class="mt-4 flex flex-wrap gap-1.5">
                            @foreach ($tags as $tag)
                                <code class="rounded-md bg-gray-200/70 px-2 py-1 font-mono text-xs text-gray-700">&lt;{{ $tag }}&gt;</code>
                            @endforeach
                        </div>
                    @endif
                </div>
            </header>

            <div class="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-10">
                {{ $slot }}
            </div>

            <footer class="mx-auto flex max-w-5xl justify-between gap-3 border-t border-gray-200 px-6 py-6">
                @if ($previous)
                    <x-kit::button tag="a" :href="route('blade.show', $previous)" color="white"
                        class="rounded-md ring-1 ring-inset">
                        <x-kit::button.icon>
                            <iconify-icon icon="lucide:arrow-left"></iconify-icon>
                        </x-kit::button.icon>
                        <x-kit::button.content>{{ $demoComponents[$previous] }}</x-kit::button.content>
                    </x-kit::button>
                @else
                    <span></span>
                @endif

                @if ($next)
                    <x-kit::button tag="a" :href="route('blade.show', $next)" color="white"
                        class="rounded-md ring-1 ring-inset">
                        <x-kit::button.content>{{ $demoComponents[$next] }}</x-kit::button.content>
                        <x-kit::button.icon>
                            <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                        </x-kit::button.icon>
                    </x-kit::button>
                @endif
            </footer>
        </main>
    </div>
</x-demo.layout>
