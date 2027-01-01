@php
    // The height, in px, every component should have at each size
    $sizes = ['2xs' => 24, 'xs' => 28, 'sm' => 32, 'md' => 36, 'lg' => 40, 'xl' => 44];
@endphp

<x-demo.page title="Sizes"
    description="Every component with a size, side by side. At the same size, they all have the same height."
    :tags="['x-kit::button', 'x-kit::tag', 'x-kit::input.base', 'x-kit::input', 'x-kit::select', 'x-kit::textarea', 'x-kit::alert', 'x-kit::choice']">

    <x-demo.section title="Same height" description="The blue band is the expected height: a component that is too tall or too short doesn't line up with it.">
        <div class="flex w-full flex-col gap-6 overflow-x-auto">
            @foreach ($sizes as $size => $height)
                <div class="flex items-center gap-4">
                    <span class="w-20 shrink-0 font-mono text-xs text-gray-500">{{ $size }} · {{ $height }}px</span>

                    {{-- items-start, or the row would stretch the components to the same height --}}
                    <div class="flex grow items-start gap-2 bg-sky-200" style="height: {{ $height }}px">
                        <x-kit::button :size="$size">
                            <x-kit::button.content>Button</x-kit::button.content>
                        </x-kit::button>

                        <x-kit::button :size="$size" aria-label="Add">
                            <x-kit::button.icon>
                                <iconify-icon icon="lucide:plus"></iconify-icon>
                            </x-kit::button.icon>
                        </x-kit::button>

                        <x-kit::tag :size="$size" color="white">
                            <x-kit::tag.icon>
                                <iconify-icon icon="lucide:tag"></iconify-icon>
                            </x-kit::tag.icon>
                            <x-kit::tag.content>Tag</x-kit::tag.content>
                        </x-kit::tag>

                        <x-kit::input.base :size="$size" color="white" class="w-24" placeholder="Input"
                            aria-label="{{ $size }} input" />

                        <x-kit::input :size="$size" class="w-28">
                            <x-kit::input.icon>
                                <iconify-icon icon="lucide:search"></iconify-icon>
                            </x-kit::input.icon>
                            <input type="text" placeholder="Group" aria-label="{{ $size }} input group" />
                        </x-kit::input>

                        <x-kit::select :size="$size" aria-label="{{ $size }} select">
                            <option>Select</option>
                        </x-kit::select>

                        <x-kit::textarea :size="$size" color="white" class="w-24 resize-none" placeholder="Textarea"
                            aria-label="{{ $size }} textarea" />

                        <x-kit::alert :size="$size" color="white">
                            <x-kit::alert.icon>
                                <iconify-icon icon="lucide:info"></iconify-icon>
                            </x-kit::alert.icon>
                            <x-kit::alert.content>Alert</x-kit::alert.content>
                        </x-kit::alert>

                        <x-kit::choice :size="$size" class="shrink-0 bg-white">
                            <x-kit::choice.item>
                                <x-kit::choice.control>
                                    <x-kit::radio :name="'size-choice-' . $size" checked />
                                    <x-kit::choice.content>
                                        <x-kit::choice.label>Choice</x-kit::choice.label>
                                        <x-kit::choice.help>Help</x-kit::choice.help>
                                    </x-kit::choice.content>
                                </x-kit::choice.control>
                            </x-kit::choice.item>
                        </x-kit::choice>
                    </div>
                </div>
            @endforeach
        </div>
    </x-demo.section>

</x-demo.page>
