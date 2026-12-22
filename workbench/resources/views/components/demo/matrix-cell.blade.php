@props([
    'color',
])

{{-- One combination of an x-demo.matrix. Colors that would vanish on the white panel get a backdrop. --}}
<td class="border-t border-gray-100 px-3 py-3">
    <div @class([
        'flex items-center gap-3',
        '-mx-2 rounded-lg p-2' => in_array($color, ['white', 'glass', 'transparent']),
        'bg-gray-200/70' => in_array($color, ['white', 'transparent']),
        'demo-mesh' => $color === 'glass',
    ])>
        {{ $slot }}
    </div>
</td>
