{{-- The attributes go on the inner element: padding on the one that collapses would stay visible while closed --}}
<div class="el-accordion-content" data-collapse="alpine" x-show="expanded" x-collapse x-cloak
    x-bind:id="$id('accordion')">
    <div {{ $attributes }}>
        {{ $slot }}
    </div>
</div>
