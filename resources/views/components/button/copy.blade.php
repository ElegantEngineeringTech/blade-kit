@props(['copy' => null])

{{-- `copied` is available on the button and to everything in the slot --}}
<x-kit::button :attributes="$attributes" x-data="{
    copied: false,
    copy(value) {
        this.copied = true;
        setTimeout(() => { this.copied = false; }, 2_000);

        navigator.clipboard.writeText(value); // require https
    },
    trigger: {
        ['x-on:click']() {
            this.copy({{ Js::from($copy) }});
        },
        ['x-bind:data-copied']() {
            return this.copied;
        },
    },
}" x-bind="trigger">
    {{ $slot }}
</x-kit::button>
