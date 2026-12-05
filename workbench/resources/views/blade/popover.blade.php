@php
    $placements = [
        'top-start', 'top', 'top-end',
        'left-start', 'right-start',
        'left', 'right',
        'left-end', 'right-end',
        'bottom-start', 'bottom', 'bottom-end',
    ];
@endphp

<x-demo.page title="Popover"
    description="Floating content anchored to a trigger with x-anchor. Closes on outside click and Escape, can trap focus, and becomes a bottom sheet below the md breakpoint."
    :tags="['x-kit::popover', 'x-kit::popover.content', 'x-kit::popover.backdrop']">

    <x-demo.section title="Basic"
        description='Give the trigger x-ref="trigger" and call toggle, show or hide from inside the popover scope.'>
        <x-kit::popover>
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset" x-ref="trigger" x-on:click="toggle"
                x-bind:aria-expanded="open">
                Open popover
            </x-kit::button>

            <x-kit::popover.content class="max-w-64">
                <div class="rounded-lg border border-gray-200 bg-white p-3 text-sm shadow-lg">
                    Popovers close when you click outside or press Escape.
                </div>
            </x-kit::popover.content>
        </x-kit::popover>
    </x-demo.section>

    <x-demo.section title="Placement" description="Any floating-ui placement. It flips automatically when there is no room.">
        <div class="mx-auto grid grid-cols-2 gap-2 sm:grid-cols-3">
            @foreach ($placements as $placement)
                <x-kit::popover>
                    <x-kit::button color="white" size="sm" class="w-full justify-center rounded-md font-mono ring-1 ring-inset"
                        x-ref="trigger" x-on:click="toggle">
                        {{ $placement }}
                    </x-kit::button>

                    <x-kit::popover.content :placement="$placement">
                        <div class="rounded-md bg-gray-900 px-2 py-1 font-mono text-xs text-white shadow-lg">
                            {{ $placement }}
                        </div>
                    </x-kit::popover.content>
                </x-kit::popover>
            @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Offset" description="Distance in pixels between trigger and content. Defaults to 4.">
        @foreach ([0, 4, 16] as $offset)
            <x-kit::popover>
                <x-kit::button color="white" class="rounded-md ring-1 ring-inset" x-ref="trigger" x-on:click="toggle">
                    offset {{ $offset }}
                </x-kit::button>

                <x-kit::popover.content :offset="$offset">
                    <div class="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-lg">
                        {{ $offset }}px away
                    </div>
                </x-kit::popover.content>
            </x-kit::popover>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Dropdown menu" description="A list of actions that closes the popover on click.">
        <x-kit::popover>
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset" x-ref="trigger" x-on:click="toggle"
                x-bind:aria-expanded="open">
                <x-slot:icon>
                    <span class="flex size-full items-center justify-center rounded-full bg-sky-500 text-[0.5rem] font-bold text-white">JC</span>
                </x-slot:icon>
                Jane Cooper
                <x-slot:icon-right>
                    <iconify-icon icon="heroicons:chevron-down"></iconify-icon>
                </x-slot:icon-right>
            </x-kit::button>

            <x-kit::popover.backdrop />

            <x-kit::popover.content placement="bottom-start" role="menu" class="w-56">
                <div class="flex flex-col rounded-lg border border-gray-200 bg-white p-1 shadow-lg">
                    <p class="px-3 py-2 text-xs text-gray-500">jane@example.com</p>
                    @foreach (['heroicons:user' => 'Profile', 'heroicons:cog-6-tooth' => 'Settings', 'heroicons:credit-card' => 'Billing'] as $icon => $label)
                        <x-kit::button size="sm" color="transparent" role="menuitem"
                            class="w-full rounded-md hover:bg-gray-100" x-on:click="hide">
                            <x-slot:icon>
                                <iconify-icon icon="{{ $icon }}"></iconify-icon>
                            </x-slot:icon>
                            {{ $label }}
                        </x-kit::button>
                    @endforeach
                    <hr class="my-1 border-gray-200" />
                    <x-kit::button size="sm" color="transparent" role="menuitem"
                        class="w-full rounded-md text-rose-600 hover:bg-rose-50" x-on:click="hide">
                        <x-slot:icon>
                            <iconify-icon icon="heroicons:arrow-right-start-on-rectangle"></iconify-icon>
                        </x-slot:icon>
                        Sign out
                    </x-kit::button>
                </div>
            </x-kit::popover.content>
        </x-kit::popover>
    </x-demo.section>

    <x-demo.section title="Focus trap"
        description="With trap, Tab cycles inside the content. Set noautofocus to false to focus the first field on open.">
        <x-kit::popover trap>
            <x-kit::button color="black" class="rounded-md ring-1 ring-inset" x-ref="trigger" x-on:click="toggle">
                <x-slot:icon>
                    <iconify-icon icon="heroicons:chat-bubble-left"></iconify-icon>
                </x-slot:icon>
                Send feedback
            </x-kit::button>

            <x-kit::popover.backdrop />

            <x-kit::popover.content placement="bottom-start" :noautofocus="false" class="w-72">
                <form class="flex flex-col gap-2 rounded-lg border border-gray-200 bg-white p-3 shadow-lg"
                    x-on:submit.prevent="hide">
                    <x-kit::field label="Your feedback" for="popover-feedback">
                        <x-kit::textarea id="popover-feedback" color="white" rows="3"
                            class="w-full rounded-md ring-1 ring-inset" placeholder="What can we improve?" />
                    </x-kit::field>
                    <div class="flex justify-end gap-2">
                        <x-kit::button size="sm" color="white" class="rounded-md ring-1 ring-inset"
                            x-on:click="hide">Cancel</x-kit::button>
                        <x-kit::button size="sm" type="submit" color="black" class="rounded-md">Send</x-kit::button>
                    </div>
                </form>
            </x-kit::popover.content>
        </x-kit::popover>
    </x-demo.section>

    <x-demo.section title="Combobox" description="A searchable multi-select built from popover, input and checkbox buttons.">
        <x-kit::popover x-data="{
            search: '',
            values: ['Option 2'],
            options: Array.from({ length: 12 }, (_, i) => 'Option ' + (i + 1)),
            get filteredOptions() {
                const search = this.search.toLowerCase();
                return search ? this.options.filter((option) => option.toLowerCase().includes(search)) : this.options;
            },
        }" trap>
            <x-kit::button class="w-56 rounded-md ring-1 ring-inset" color="white" x-ref="trigger" x-on:click="toggle">
                <span x-text="values.length ? values.join(', ') : 'Select options'" class="truncate"></span>
                <x-slot:icon-right class="ml-auto">
                    <iconify-icon icon="heroicons:chevron-up-down"></iconify-icon>
                </x-slot:icon-right>
            </x-kit::button>

            <x-kit::popover.backdrop />

            <x-kit::popover.content placement="bottom-start" class="md:w-72">
                <div class="flex w-full flex-col rounded-lg border border-gray-200 bg-white shadow-lg">
                    <div class="border-b border-gray-200 p-1">
                        <x-kit::input color="transparent" size="sm" class="items-center">
                            <x-kit::input.icon>
                                <iconify-icon icon="lucide:search"></iconify-icon>
                            </x-kit::input.icon>
                            <input type="text" placeholder="Search" x-model="search" aria-label="Search options" />
                        </x-kit::input>
                    </div>

                    <div class="flex max-h-56 flex-col gap-0.5 overflow-auto p-1">
                        <template x-for="option in filteredOptions" x-bind:key="option">
                            <x-kit::button class="w-full rounded-md" color="transparent" color-checked="gray-light" size="sm">
                                <x-slot:input>
                                    <input type="checkbox" name="combobox[]" class="peer/input" x-bind:value="option" x-model="values" />
                                </x-slot:input>
                                <span x-text="option"></span>
                                <x-slot:icon-right class="invisible ml-auto peer-checked/input:visible">
                                    <iconify-icon icon="lucide:check"></iconify-icon>
                                </x-slot:icon-right>
                            </x-kit::button>
                        </template>
                        <p x-show="!filteredOptions.length" class="px-3 py-2 text-sm text-gray-500">No results</p>
                    </div>
                </div>
            </x-kit::popover.content>
        </x-kit::popover>
    </x-demo.section>

    <x-demo.section title="Animation" description='animation="default" scales in from the anchor side; any other value disables it.'>
        @foreach (['default', 'none'] as $animation)
            <x-kit::popover>
                <x-kit::button color="white" class="rounded-md ring-1 ring-inset" x-ref="trigger" x-on:click="toggle">
                    animation="{{ $animation }}"
                </x-kit::button>

                <x-kit::popover.content :animation="$animation">
                    <div class="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-lg">
                        Animation: {{ $animation }}
                    </div>
                </x-kit::popover.content>
            </x-kit::popover>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Mobile bottom sheet"
        description="Below the md breakpoint, content docks to the bottom of the screen and x-kit::popover.backdrop dims the page. Resize the window to try it.">
        <x-kit::popover>
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset" x-ref="trigger" x-on:click="toggle">
                Share
                <x-slot:icon-right>
                    <iconify-icon icon="heroicons:share"></iconify-icon>
                </x-slot:icon-right>
            </x-kit::button>

            <x-kit::popover.backdrop />

            <x-kit::popover.content placement="bottom" class="md:w-72">
                <div class="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
                    <p class="font-semibold">Share this page</p>
                    <x-kit::input color="gray" size="sm" class="items-center rounded-md ring-1 ring-inset">
                        <input type="text" value="https://example.com/p/42" readonly aria-label="Link" />
                        <x-slot:end>
                            <x-kit::button.copy copy="https://example.com/p/42" tooltip="Copy" tooltip-checked="Copied!"
                                size="xs" color="white" class="mr-1 rounded ring-1 ring-inset">
                                <x-slot:icon>
                                    <iconify-icon icon="heroicons:clipboard"></iconify-icon>
                                </x-slot:icon>
                                <x-slot:icon-checked>
                                    <iconify-icon icon="heroicons:check"></iconify-icon>
                                </x-slot:icon-checked>
                                Copy
                            </x-kit::button.copy>
                        </x-slot:end>
                    </x-kit::input>
                </div>
            </x-kit::popover.content>
        </x-kit::popover>
    </x-demo.section>

</x-demo.page>
