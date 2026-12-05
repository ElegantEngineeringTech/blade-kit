@blaze()

<div {{ $attributes->class(['el-range-tooltip-container']) }} x-bind:style="{
    '--el-range-progress': progress
}">
    <div class="el-range-tooltip-position">
        {{ $slot }}
    </div>
</div>
