<?php

use Illuminate\Support\MessageBag;
use Illuminate\Support\ViewErrorBag;

it('renders the same with and without Blaze', function (string $template) {
    $render = function (bool $blaze) use ($template) {
        $this->useBlaze($blaze);

        view()->share('errors', (new ViewErrorBag)->put('default', new MessageBag(['email' => 'Already <b>taken</b>'])));

        // The same compiled view is rendered twice, so nothing dynamic can be fixed by the first render
        // A folded component leaves a space in its tag in place of a null attribute
        return array_map(fn (array $data) => preg_replace('/ (?=[">])/', '', renderBlade($template, $data)), [
            ['value' => 'sky', 'text' => 'A & "B"', 'on' => true, 'count' => 120],
            ['value' => null, 'text' => null, 'on' => false, 'count' => 0],
        ]);
    };

    expect($render(true))->toBe($render(false));
})->with([
    'dynamic props' => <<<'BLADE'
        <x-kit::button :color="$value" :disabled="$on"><x-kit::button.badge :count="$count" /></x-kit::button>
        <x-kit::tag :color="$value" /><x-kit::badge :count="$count" :color="$value" :label="$text" />
        <x-kit::input.base :color="$value" :disabled="$on" /><x-kit::textarea :color="$value" :autosized="$on" />
        <x-kit::checkbox :value="$value" :checked="$on" /><x-kit::radio :value="$value" :checked="$on" />
        <x-kit::switch :color="$value" :checked="$on" /><x-kit::range.input :color="$value" :required="$on" />
        BLADE,
    'buttons' => <<<'BLADE'
        <x-kit::button :tag="$on ? 'label' : 'a'" :color-checked="$value" :download="$on" :wire:target="$value" ::class="{ a: b }">
            <x-kit::button.icon>{{ $text }}</x-kit::button.icon> @if ($on) <x-kit::button.content>{{ $text }}</x-kit::button.content> @endif
        </x-kit::button>
        <x-kit::button.copy :copy="$text" :size="$value" class="a"><x-kit::button.content>{{ $text }}</x-kit::button.content></x-kit::button.copy>
        <x-kit::accordion.button :color="$value" :title="$text"><x-kit::tag :tag="$on ? 'b' : 'i'">{{ $text }}</x-kit::tag></x-kit::accordion.button>
        BLADE,
    'selects' => <<<'BLADE'
        <x-kit::select :color="$value" :disabled="$on" :required="$on" wire:model="{{ $value }}" ::class="{ a: b }">
            @foreach (['a', 'b'] as $option) <option @selected($loop->first === $on)>{{ $option }} {{ $text }}</option> @endforeach
        </x-kit::select>
        <x-kit::select.group :size="$value" :class="$value"><x-kit::select.icon>{{ $text }}</x-kit::select.icon><select></select></x-kit::select.group>
        BLADE,
    'dynamic attributes' => <<<'BLADE'
        <x-kit::button.icon :class="$value" :title="$text" /><x-kit::button.content id="a-{{ $value }}" :hidden="$on" />
        <x-kit::input.icon :class="$value" :title="$text" /><x-kit::field.label for="a-{{ $value }}" :hidden="$on" />
        <x-kit::alert.icon :$text /><x-kit::input.card @class(['a', 'b' => $on]) /><x-kit::input.base :value="$text" />
        <x-kit::choice.control :class="$value"><x-kit::choice.content :class="$value"><x-kit::choice.label :for="$value">{{ $text }}</x-kit::choice.label><x-kit::choice.help :title="$text">{{ $text }}</x-kit::choice.help></x-kit::choice.content></x-kit::choice.control>
        <x-kit::field.error error="email" :class="$value" :title="$text" /><x-kit::field.error :error="$value" />
        BLADE,
    // Only one thing is dynamic in each, so the components are folded unless it makes it unsafe
    'folded' => <<<'BLADE'
        <x-kit::button :wire:target="$value" /><x-kit::button wire:target="save" :title="$text">{{ $text }}</x-kit::button>
        <x-kit::button :color="$value" /><x-kit::button :type="$value" /><x-kit::select :color="$value" /><x-kit::select :title="$text">{{ $text }}</x-kit::select>
        <x-kit::tag :color="$value">{{ $text }}</x-kit::tag><x-kit::tag :size="$value" /><x-kit::input.base :color="$value" /><x-kit::textarea :color="$value">{{ $text }}</x-kit::textarea>
        <x-kit::checkbox :value="$value" /><x-kit::radio :title="$text" /><x-kit::switch :role="$value" /><x-kit::range.input :title="$text" /><x-kit::popover.backdrop :title="$text" />
        <x-kit::choice.label :for="$value">{{ $text }}</x-kit::choice.label><x-kit::choice.label :tag="$on ? 'p' : 'span'">{{ $text }}</x-kit::choice.label>
        BLADE,
    'enums' => '<x-kit::button :value="Monolog\Level::Info" /><x-kit::input.base :value="Monolog\Level::Info" /><x-kit::tag :data-level="Monolog\Level::Info" />',
    'dynamic slots' => <<<'BLADE'
        <x-kit::button.content>@if ($on) {{ $text }} @endif</x-kit::button.content>
        <x-kit::tag.icon>@foreach (range(0, $count) as $i) {{ $loop->index }} @endforeach</x-kit::tag.icon>
        <x-kit::field.help>@error('email') {!! $message !!} @enderror {{ $text }}</x-kit::field.help>
        <x-kit::select.icon><x-slot>{{ $text }}</x-slot></x-kit::select.icon><x-kit::textarea>{{ $text }}</x-kit::textarea>
        <x-kit::range.ticks>@if ($on) 1 @endif</x-kit::range.ticks><x-kit::range.tooltip.content />
        BLADE,
    'forwarded attributes' => <<<'BLADE'
        @php($bag = new Illuminate\View\ComponentAttributeBag(['class' => 'z', 'title' => e($text)]))
        <x-kit::field :attributes="$bag">
            <x-kit::field.label :attributes="$bag" class="y">{{ $text }}</x-kit::field.label>
            <x-kit::input.base :attributes="$bag->merge(['data-a' => 1])" />
            <x-kit::field.error error="email" :attributes="$bag" />
        </x-kit::field>
        BLADE,
    'dynamic component' => '<x-dynamic-component :component="$on ? \'kit::button.icon\' : \'kit::field.help\'" :title="$text">{{ $text }}</x-dynamic-component>',
]);

it('renders the current errors with Blaze', function () {
    $this->useBlaze();

    foreach (['First', 'Second', null] as $message) {
        view()->share('errors', (new ViewErrorBag)->put('default', new MessageBag(array_filter(['email' => $message]))));

        expect(trim(strip_tags(renderBlade('<x-kit::field.error error="email" />'))))->toBe($message ?? '');
    }
});
