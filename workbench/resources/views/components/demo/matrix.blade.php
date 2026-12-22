@props([
    'columns',
])

{{-- A table with one row per color (x-demo.matrix-row) and one column per variant. --}}
<div class="w-full overflow-x-auto">
    <table class="w-full border-separate border-spacing-0 text-left">
        <thead>
            <tr>
                <th scope="col" class="sticky -left-px z-20 w-24 bg-white pb-2 pr-3"><span class="sr-only">color</span></th>
                @foreach ($columns as $column)
                    <th scope="col" class="px-3 pb-2 text-sm font-semibold">{{ $column }}</th>
                @endforeach
            </tr>
        </thead>
        <tbody>
            {{ $slot }}
        </tbody>
    </table>
</div>
