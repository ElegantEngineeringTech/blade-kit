<div {{ $attributes->class(['el-range-tooltip']) }} x-bind:style="{
    '--el-range-progress': progress
}">
    <div class="el-range-tooltip-position">
        {{ $slot }}
    </div>
</div>
