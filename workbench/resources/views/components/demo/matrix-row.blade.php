@props([
    'label',
])

{{-- One color of an x-demo.matrix. The label stays visible when the table scrolls sideways. --}}
<tr>
    <th scope="row" class="sticky -left-px z-20 border-t border-gray-100 bg-white py-3 pr-3 font-mono text-xs font-normal text-gray-500">{{ $label }}</th>
    {{ $slot }}
</tr>
