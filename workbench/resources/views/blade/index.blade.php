<x-demo.layout>

    <header class="flex items-center justify-between gap-3 border-b border-gray-200 px-4 py-3">
        <div class="flex items-baseline gap-2">
            <h1 class="font-bold">Blade Kit</h1>
            <span class="text-sm text-gray-500">{{ count($demoComponents) }} examples</span>
        </div>

        <div class="flex rounded-lg bg-gray-200/70 p-1 text-sm *:rounded-md">
            <x-kit::button tag="a" href="/" size="sm" color="white" class="shadow-sm ring-1 ring-inset">
                <x-kit::button.content>Blade</x-kit::button.content>
            </x-kit::button>
            <x-kit::button tag="a" href="/vue" size="sm" color="transparent" class="text-gray-600 hover:text-gray-900">
                <x-kit::button.content>Vue</x-kit::button.content>
            </x-kit::button>
            <x-kit::button tag="a" href="/react" size="sm" color="transparent" class="text-gray-600 hover:text-gray-900">
                <x-kit::button.content>React</x-kit::button.content>
            </x-kit::button>
        </div>
    </header>

    <div class="overflow-hidden">
        <div class="-mr-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">

            <x-demo.cell title="Button" :href="route('blade.show', 'button')">
                <div class="flex flex-wrap items-center justify-center gap-2">
                    <x-kit::button color="black" class="rounded-md">
                        <x-kit::button.icon>
                            <iconify-icon icon="lucide:plus"></iconify-icon>
                        </x-kit::button.icon>
                        <x-kit::button.content>New project</x-kit::button.content>
                    </x-kit::button>

                    <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                        <x-kit::button.content>Cancel</x-kit::button.content>
                    </x-kit::button>
                </div>

                <div class="flex flex-wrap items-center justify-center gap-2">
                    <x-kit::button color="rose" variant="light" size="sm" class="rounded-md">
                        <x-kit::button.icon>
                            <iconify-icon icon="lucide:trash-2"></iconify-icon>
                        </x-kit::button.icon>
                        <x-kit::button.content>Delete</x-kit::button.content>
                    </x-kit::button>

                    <x-kit::button color="white" size="sm" class="rounded-md ring-1 ring-inset" data-loading>
                        <x-kit::button.content>Saving</x-kit::button.content>
                    </x-kit::button>

                    <x-kit::button color="white" size="sm" class="rounded-full ring-1 ring-inset" x-tooltip.raw="Settings"
                        aria-label="Settings">
                        <x-kit::button.icon>
                            <iconify-icon icon="lucide:settings"></iconify-icon>
                        </x-kit::button.icon>
                    </x-kit::button>
                </div>
            </x-demo.cell>

            <x-demo.cell title="Popover" :href="route('blade.show', 'popover')">
                <x-kit::popover>
                    <x-kit::button color="white" class="rounded-md ring-1 ring-inset" x-ref="trigger"
                        x-on:click="toggle" x-bind:aria-expanded="open">
                        <x-kit::button.content>Options</x-kit::button.content>
                        <x-kit::button.icon>
                            <iconify-icon icon="lucide:chevron-down"></iconify-icon>
                        </x-kit::button.icon>
                    </x-kit::button>

                    <x-kit::popover.backdrop />

                    <x-kit::popover.content placement="bottom-start" class="w-48">
                        <div class="flex flex-col gap-0.5 rounded-lg border border-gray-200 bg-white p-1 shadow-lg">
                            <x-kit::button size="sm" color="transparent" class="w-full rounded-md hover:bg-gray-100"
                                x-on:click="hide">
                                <x-kit::button.icon>
                                    <iconify-icon icon="lucide:square-pen"></iconify-icon>
                                </x-kit::button.icon>
                                <x-kit::button.content>Edit</x-kit::button.content>
                            </x-kit::button>
                            <x-kit::button size="sm" color="transparent" class="w-full rounded-md hover:bg-gray-100"
                                x-on:click="hide">
                                <x-kit::button.icon>
                                    <iconify-icon icon="lucide:copy"></iconify-icon>
                                </x-kit::button.icon>
                                <x-kit::button.content>Duplicate</x-kit::button.content>
                            </x-kit::button>
                            <x-kit::button size="sm" color="transparent"
                                class="w-full rounded-md text-rose-600 hover:bg-rose-50" x-on:click="hide">
                                <x-kit::button.icon>
                                    <iconify-icon icon="lucide:trash-2"></iconify-icon>
                                </x-kit::button.icon>
                                <x-kit::button.content>Delete</x-kit::button.content>
                            </x-kit::button>
                        </div>
                    </x-kit::popover.content>
                </x-kit::popover>
            </x-demo.cell>

            <x-demo.cell title="Accordion" :href="route('blade.show', 'accordion')">
                <div class="w-full max-w-64 divide-y divide-gray-200 rounded-lg bg-white ring-1 ring-gray-200">
                    @foreach (['What is Blade Kit?' => 'Blade components built on Tailwind CSS and Alpine.js.', 'Does it need Alpine?' => 'Interactive components such as popovers and accordions do.'] as $question => $answer)
                        <x-kit::accordion :expanded="$loop->first">
                            <x-kit::accordion.button color="transparent" class="w-full font-semibold">
                                <x-kit::button.content>{{ $question }}</x-kit::button.content>
                                <x-kit::button.icon class="ml-auto transition-transform"
                                    x-bind:class="expanded && 'rotate-180'">
                                    <iconify-icon icon="lucide:chevron-down"></iconify-icon>
                                </x-kit::button.icon>
                            </x-kit::accordion.button>

                            <x-kit::accordion.content class="px-3 pb-3 text-sm text-gray-600">{{ $answer }}</x-kit::accordion.content>
                        </x-kit::accordion>
                    @endforeach
                </div>
            </x-demo.cell>

            <x-demo.cell title="Input" :href="route('blade.show', 'input')">
                <x-kit::input color="white" class="w-full max-w-64 rounded-md ring-1 ring-inset">
                    <x-kit::input.icon>
                        <iconify-icon icon="lucide:search"></iconify-icon>
                    </x-kit::input.icon>

                    <input type="search" placeholder="Search" aria-label="Search" />

                    <x-kit::tag color="gray" class="rounded font-mono">
                        <x-kit::tag.content>⌘K</x-kit::tag.content>
                    </x-kit::tag>
                </x-kit::input>

                <x-kit::input.base color="white" class="w-full max-w-64 rounded-md ring-1 ring-inset"
                    placeholder="you@example.com" aria-label="Email" />
            </x-demo.cell>

            <x-demo.cell title="Textarea" :href="route('blade.show', 'textarea')">
                <x-kit::textarea color="white" autosized placeholder="Write a comment…"
                    class="w-full max-w-64 rounded-md ring-1 ring-inset" aria-label="Comment" />
            </x-demo.cell>

            <x-demo.cell title="Select" :href="route('blade.show', 'select')">
                <x-kit::select color="white" class="w-full max-w-48 rounded-md ring-1 ring-inset" aria-label="Country">
                    <option>France</option>
                    <option>Germany</option>
                    <option>Italy</option>
                    <option>Spain</option>
                </x-kit::select>
            </x-demo.cell>

            <x-demo.cell title="Checkbox" :href="route('blade.show', 'checkbox')">
                <div class="flex flex-col gap-2">
                    <label class="flex gap-2">
                        <x-kit::checkbox checked />
                        Email notifications
                    </label>
                    <label class="flex gap-2">
                        <x-kit::checkbox />
                        Push notifications
                    </label>
                    <label class="flex gap-2 text-gray-400">
                        <x-kit::checkbox disabled />
                        SMS (unavailable)
                    </label>
                </div>
            </x-demo.cell>

            <x-demo.cell title="Radio" :href="route('blade.show', 'radio')">
                <div class="flex flex-col gap-2">
                    @foreach (['Daily', 'Weekly', 'Monthly'] as $frequency)
                        <label class="flex gap-2">
                            <x-kit::radio name="index-frequency" :value="$frequency" :checked="$loop->index === 1" />
                            {{ $frequency }}
                        </label>
                    @endforeach
                </div>
            </x-demo.cell>

            <x-demo.cell title="Switch" :href="route('blade.show', 'switch')">
                <div class="flex flex-col gap-3">
                    <label class="flex items-center gap-3">
                        <x-kit::switch checked />
                        Wi-Fi
                    </label>
                    <label class="flex items-center gap-3">
                        <x-kit::switch color="sky" />
                        Bluetooth
                    </label>
                    <label class="flex items-center gap-3 text-gray-400">
                        <x-kit::switch checked disabled />
                        Airplane mode
                    </label>
                </div>
            </x-demo.cell>

            <x-demo.cell title="Range" :href="route('blade.show', 'range')">
                <x-kit::range class="w-52 rounded-full">
                    <x-kit::range.input min="0" max="100" step="10" value="40" class="mb-1 w-full" x-model="value"
                        x-ref="input" aria-label="Volume" />

                    <x-kit::range.ticks class="px-2.5" />

                    <x-kit::range.tooltip>
                        <x-kit::range.tooltip.content class="rounded" />
                    </x-kit::range.tooltip>

                    <x-kit::range.progress />
                </x-kit::range>
            </x-demo.cell>

            <x-demo.cell title="Input card" :href="route('blade.show', 'input-card')">
                <div class="flex w-full max-w-64 flex-col gap-2">
                    @foreach (['Hobby' => 'Free forever', 'Pro' => '€12 / month'] as $plan => $price)
                        <x-kit::input.card class="rounded-lg ring-1 ring-inset">
                            <x-kit::radio name="index-plan" :value="$plan" :checked="$loop->last" />
                            <div class="-mt-0.5">
                                <p class="font-semibold">{{ $plan }}</p>
                                <p class="text-sm text-gray-500">{{ $price }}</p>
                            </div>
                        </x-kit::input.card>
                    @endforeach
                </div>
            </x-demo.cell>

            <x-demo.cell title="Choice" :href="route('blade.show', 'choice')">
                <x-kit::choice class="w-full max-w-64 rounded-lg bg-white ring-1 ring-gray-200">
                    @foreach (['Standard' => '4–6 days', 'Express' => '2–3 days'] as $name => $delay)
                        <x-kit::choice.item>
                            <x-kit::choice.control>
                                <x-kit::radio name="index-choice" :value="$name" :checked="$loop->last" />
                                <x-kit::choice.content>
                                    <x-kit::choice.label>{{ $name }}</x-kit::choice.label>
                                    <x-kit::choice.help>{{ $delay }}</x-kit::choice.help>
                                </x-kit::choice.content>
                            </x-kit::choice.control>
                        </x-kit::choice.item>
                    @endforeach
                </x-kit::choice>
            </x-demo.cell>

            <x-demo.cell title="Field" :href="route('blade.show', 'field')">
                <x-kit::field
                    class="w-full max-w-64">
                    <x-kit::field.label for="index-username">Username</x-kit::field.label>
                    <x-kit::input.base id="index-username" color="white" class="rounded-md ring-1 ring-inset"
                        placeholder="jane_doe" />
                    <x-kit::field.help>Visible on your public profile.</x-kit::field.help>
                </x-kit::field>
            </x-demo.cell>

            <x-demo.cell title="Alert" :href="route('blade.show', 'alert')">
                <x-kit::alert color="emerald" size="md" class="w-full rounded-md">
                    <x-kit::alert.icon>
                        <iconify-icon icon="lucide:circle-check"></iconify-icon>
                    </x-kit::alert.icon>
                    <x-kit::alert.content>Your changes have been saved.</x-kit::alert.content>
                </x-kit::alert>

                <x-kit::alert color="rose" size="md" class="w-full rounded-md">
                    <x-kit::alert.icon>
                        <iconify-icon icon="lucide:triangle-alert"></iconify-icon>
                    </x-kit::alert.icon>
                    <x-kit::alert.content>Payment failed. Please update your card.</x-kit::alert.content>
                </x-kit::alert>
            </x-demo.cell>

            <x-demo.cell title="Badge" :href="route('blade.show', 'badge')">
                <div class="flex items-center gap-4">
                    <x-kit::button color="white" class="rounded-full ring-1 ring-inset"
                        aria-label="Notifications (unread)">
                        <x-kit::button.icon>
                            <iconify-icon icon="lucide:bell"></iconify-icon>
                            <x-kit::button.badge :count="1" />
                        </x-kit::button.icon>
                    </x-kit::button>

                    <x-kit::badge :count="3" label="3 unread messages" />
                    <x-kit::badge :count="42" color="sky" label="42 new" />
                    <x-kit::badge :count="128" color="black" label="128 notifications" />
                </div>
            </x-demo.cell>

            <x-demo.cell title="Tag" :href="route('blade.show', 'tag')">
                <div class="flex max-w-64 flex-wrap justify-center gap-2">
                    <x-kit::tag color="emerald" variant="light" class="rounded-full">
                        <x-kit::tag.content>Active</x-kit::tag.content>
                    </x-kit::tag>
                    <x-kit::tag color="amber" variant="light" class="rounded-full">
                        <x-kit::tag.content>Pending</x-kit::tag.content>
                    </x-kit::tag>
                    <x-kit::tag color="rose" variant="light" class="rounded-full">
                        <x-kit::tag.content>Failed</x-kit::tag.content>
                    </x-kit::tag>
                    <x-kit::tag color="white" class="rounded-full ring-1 ring-inset">
                        <x-kit::tag.icon>
                            <iconify-icon icon="lucide:hash"></iconify-icon>
                        </x-kit::tag.icon>
                        <x-kit::tag.content>design</x-kit::tag.content>
                        <x-kit::button color="transparent" size="2xs" class="rounded-full hover:bg-gray-100"
                            aria-label="Remove design">
                            <x-kit::button.icon>
                                <iconify-icon icon="lucide:x"></iconify-icon>
                            </x-kit::button.icon>
                        </x-kit::button>
                    </x-kit::tag>
                </div>
            </x-demo.cell>

            <x-demo.cell title="Sizes" :href="route('blade.show', 'sizes')">
                @foreach (['sm', 'md', 'lg'] as $size)
                    <div class="flex items-start gap-2">
                        <x-kit::button :size="$size" class="rounded-md">
                            <x-kit::button.content>Button</x-kit::button.content>
                        </x-kit::button>
                        <x-kit::tag :size="$size" color="white" class="rounded-md">
                            <x-kit::tag.content>Tag</x-kit::tag.content>
                        </x-kit::tag>
                        <x-kit::input.base :size="$size" color="white" class="w-24 rounded-md" placeholder="Input"
                            aria-label="{{ $size }} input" />
                    </div>
                @endforeach
            </x-demo.cell>

            <x-demo.cell title="Colors" :href="route('blade.show', 'colors')">
                @foreach (['sky', 'emerald', 'rose'] as $color)
                    <div class="flex *:first:rounded-l-md *:last:rounded-r-md">
                        <x-kit::button :color="$color">
                            <x-kit::button.content>Button</x-kit::button.content>
                        </x-kit::button>
                        <x-kit::tag :color="$color" size="md">
                            <x-kit::tag.content>Tag</x-kit::tag.content>
                        </x-kit::tag>
                        <x-kit::input.base :color="$color" class="w-24" placeholder="Input" aria-label="{{ $color }} input" />
                    </div>
                @endforeach
            </x-demo.cell>

        </div>
    </div>

</x-demo.layout>
