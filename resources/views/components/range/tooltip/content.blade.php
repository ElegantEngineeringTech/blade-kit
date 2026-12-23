<div {{ $attributes->class(['el-range-tooltip-content']) }}>
    @if ($slot->isEmpty())
        <span x-text="value"></span>
    @else
        {{ $slot }}
    @endif
</div>
