# Changelog

All notable changes to `blade-kit` will be documented in this file.

## Unreleased

### Icon in a select

Put your own `<select>` in the new `x-kit::select.group` / `SelectGroup`, with an `x-kit::select.icon` / `SelectIcon` before it. The icon is on the left, and clicking it opens the select.

```blade
<x-kit::select.group class="rounded-md">
    <x-kit::select.icon>
        <iconify-icon icon="lucide:globe"></iconify-icon>
    </x-kit::select.icon>
    <select name="country">
        <option>France</option>
        <option>Germany</option>
    </select>
</x-kit::select.group>
```

- It works like an input group: `size`, `color`, `variant` and your classes go on the group, and `name`, `disabled`, `v-model` or `onChange` on your own `<select>`.
- To style the group while the select is disabled, use `has-[select:disabled]:`. `has-disabled:` also matches a disabled option.
- `x-kit::select` / `Select` is unchanged.

### Animated icon in the copy button

Put two icons in the new `x-kit::button.copy.icon` / `ButtonCopyIcon`. The second one replaces the first one with an animation while `copied`, so you don't need `x-show` or `copied` for the icon anymore.

```blade
<x-kit::button.copy copy="secret">
    <x-kit::button.copy.icon>
        <iconify-icon icon="lucide:clipboard"></iconify-icon>
        <iconify-icon icon="lucide:check"></iconify-icon>
    </x-kit::button.copy.icon>
</x-kit::button.copy>
```

- The copy button has a `data-copied` attribute while `copied`, to style anything else in it.
- Icons in `button.icon` / `ButtonIcon` still work as before, without an animation.

### Faster with Blaze

When [Blaze](https://github.com/livewire/blaze) is installed, a button, a tag, a select or a field error now renders about 10 times faster. Buttons, tags, selects, form controls and their parts are almost free when their props aren't dynamic.

**If you use Blaze, update it to 1.0.21 or later, and run `php artisan view:clear` after updating.** Until you clear the views, these components are missing from the pages Laravel has already compiled, or throw an error.

There are a few limits with Blaze:

- For an Alpine event named like a Blade directive, use `x-on:`, not `@`: `x-on:selected="..."`, not `@selected="..."`. The same goes for `error`, `checked`, `disabled`, `required`, `empty`, `once`, `session`...
- Pass the value of an enum, not the enum itself, to an attribute that isn't a prop: `:value="$status->value"`.
- With a Livewire component inside a button or a tag in a loop, put `wire:key` on an element around the button or the tag.
- Your own Blade components can't read the props of a button, a tag or a select with `@aware`, unless they use Blaze too.

The components that often contain Livewire components, like `x-kit::field`, `x-kit::alert` or `x-kit::popover`, still render without Blaze, so `wire:key` works on them.

## v4.0.0

### Buttons are now composed from parts

Buttons no longer have slots. You put the parts you need inside, in the order you want, and the button handles the spacing in CSS.

```blade
<x-kit::button color="black" class="rounded-md">
    <x-kit::button.icon>
        <iconify-icon icon="lucide:download"></iconify-icon>
    </x-kit::button.icon>
    <x-kit::button.content>Download</x-kit::button.content>
</x-kit::button>
```

| Blade                   | Vue and React   | What it is                                                                   |
| ----------------------- | --------------- | ---------------------------------------------------------------------------- |
| `x-kit::button.icon`    | `ButtonIcon`    | An icon, anywhere in the button                                              |
| `x-kit::button.content` | `ButtonContent` | The label. Add `truncate` to cut a long one                                  |
| `x-kit::button.badge`   | `ButtonBadge`   | A count, pinned to the icon or the button it is in. Hidden when `count` is 0 |
| `x-kit::button.loader`  | `ButtonLoader`  | Optional text next to the spinner while loading                              |

- A button with only an icon is square, at every size. It stays square with your own padding, like `p-3`.
- `x-kit::tag` / `Tag`, or any other element, can go directly in a button. It is spaced like an icon, and a tag doesn't make the button taller.
- With `truncate` on its content, a button or a tag shrinks to fit its parent. With a variant like `md:truncate`, add `shrink max-w-full` to the button or tag yourself.
- Sizes and spacing are the same as before.
- Buttons render about twice as fast in Blade, with fewer elements: the spinner is now pure CSS.

### Fixed

- Vue: a `ButtonCopy` with only an icon was not square.
- Blade: `x-kit::accordion.button` ignored its `icon` slot.
- Vue: the `type` of a `Tag` was ignored.
- Input groups: icons overlapped the text in `2xs`, and on the right side in `xs`.
- Alerts: the icon was too small and off-center in `xl`.
- Buttons and tags: the icon was too small in `xl`.
- Range: only `emerald`, `rose` and `transparent` had an effect, and `rose` only on the container. It now takes the same colors as the switch.
- Input groups: icons were too small and off-center in `2xs`, `sm`, `lg` and `xl`, and further from the text in `sm` and `lg` than in the other sizes.
- Input groups: a checkbox or a radio in the group was stretched like a text input.
- Selects: a `border` took the color of the text instead of the one of the select.
- Buttons: once checked, `yellow` and `amber` had a different edge from the other colors.
- Elevated: a shadow color, like `shadow-rose-500`, had no effect.
- Selects: the arrow was gray on every color, and hard to see on dark ones. It is now white where the text is white.
- Buttons: once checked, `light` had a faint darker edge, and `glass` a dark outline.
- Input groups: the icon was much darker in `light` `gray` than in the other `light` colors.
- Inputs: the placeholder of a `white`, `gray`, `glass` or `transparent` input had a different color from the one of a textarea. Both are now half of the color of the text, so it is a little darker in white inputs.

### Migrating from v3

**This is a breaking change for every button**, including the ones with only text: the label must be in `button.content`. Blade and Vue don't warn about the old slots, so search for them. In React, TypeScript reports the old props, but not a label without `ButtonContent`.

```diff
- <x-kit::button>Save</x-kit::button>
+ <x-kit::button>
+     <x-kit::button.content>Save</x-kit::button.content>
+ </x-kit::button>
```

| Before (Blade / Vue / React)                                        | After                                                                                       |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Text directly in the button, or `x-slot:content`                    | `button.content`                                                                            |
| `x-slot:icon` / `#icon` / `icon`                                    | `button.icon`, before the content                                                           |
| `x-slot:icon-right` / `#icon-right` / `iconRight`                   | `button.icon`, after the content                                                            |
| `x-slot:input` / `#input` / `input`                                 | The input directly in the button, **and `tag="label"` on the button**                       |
| `x-slot:loader` / `#loader` / `loader`                              | `button.loader`                                                                             |
| `x-slot:before`, `x-slot:after` / `#before`, `#after`               | Directly in the button                                                                      |
| `badge` prop                                                        | `button.badge` with `count`, in the icon or in the button                                   |
| `offset` on buttons, `offset` / `unoffset` on tags                  | Remove it, icons always have the same spacing                                               |
| `tooltip` on `x-kit::button`, `tooltip-checked` on `button.copy`    | `x-tooltip`, see [Tooltips](#blade-components-have-no-tooltip-prop)                         |
| `x-kit::button.base`                                                | `x-kit::button`                                                                             |
| `x-kit::button.icon` with the `icon` or `badge` props               | The icon and the badge directly inside it                                                   |
| `x-slot:icon-checked` on `x-kit::button.copy`                       | Two icons in `button.icon`, with `x-show="!copied"` and `x-show="copied" x-cloak`           |
| `#icon="{ copied }"` on `ButtonCopy` (Vue)                          | `v-slot="{ copied }"`, or `#default="{ copied }"` next to `#tooltip`                        |
| `icon={(copied) => …}` on `ButtonCopy` (React)                      | `children`: `{({ copied }) => …}`                                                           |
| `#icon-right="{ expanded }"` / `iconRight={…}` on `AccordionButton` | `v-slot="{ expanded }"` / `children`: `{({ expanded }) => …}`                               |
| `.el-loader`, `.el-loader-spin` in your CSS                         | `.el-button-loader`; the spinner is the `::after` of the button, or the loader's `::before` |

Three details can change how a button looks:

- `button.content` is no longer a flex container. If you put several elements in it, add `flex` and a gap. If you stretch it with `grow`, add `text-start` to keep the label on the left.
- The button has the same padding on every side, and `button.content` adds 4px (`px-1`) on its left and right. If you set your own `px-*` on a button with text, use 4px less: `px-6` becomes `px-5`.
- The parts are already spaced. Remove margins and gaps you added between them yourself.

To list the buttons left to migrate:

```bash
grep -rnE '<x-kit::(button|button\.copy|accordion\.button)([ >]|$)|<(Button|ButtonCopy|AccordionButton)([ >]|$)' resources
```

**Published views:** if you published the views, publish them again with `php artisan vendor:publish --tag="blade-kit-views" --force`, then reapply your changes, because `--force` overwrites them. Delete `button/base.blade.php` and `tag/base.blade.php`, which are no longer used.

### Tags are composed from parts too

```blade
<x-kit::tag color="emerald" variant="light" class="rounded-full">
    <x-kit::tag.icon>
        <iconify-icon icon="lucide:circle-check"></iconify-icon>
    </x-kit::tag.icon>
    <x-kit::tag.content>Paid</x-kit::tag.content>
</x-kit::tag>
```

It works like the button: `x-kit::tag.icon` / `TagIcon` and `x-kit::tag.content` / `TagContent`, in the order you want, with the label always in the content. A button directly in a tag sits flush against its edge.

| Before (Blade / Vue / React)                      | After                                             |
| ------------------------------------------------- | ------------------------------------------------- |
| Text directly in the tag, or `x-slot:content`     | `tag.content`                                     |
| `x-slot:icon` / `#icon` / `icon`                  | `tag.icon`, before the content                    |
| `x-slot:icon-right` / `#icon-right` / `iconRight` | `tag.icon`, after the content                     |
| `x-slot:button` / `#button` / `button`            | The button directly in the tag, after the content |
| `truncate`                                        | `class="truncate"` on `tag.content`               |
| `x-kit::tag.base`                                 | `x-kit::tag`                                      |
| `x-kit::tag.icon` with the `icon` prop            | The icon directly inside it                       |
| `.el-tag-button` in your CSS                      | `.el-tag > .el-button`                            |

Like buttons, tags have the same padding on every side and `tag.content` adds 4px on its left and right: `px-3` on a tag with text becomes `px-2`. In Vue and React, tags no longer shrink in a tight row unless their content has `truncate`, as in Blade.

### Accordions are composed from parts too

```blade
<x-kit::accordion>
    <x-kit::accordion.button class="w-full font-semibold">
        <x-kit::button.content>Shipping details</x-kit::button.content>
    </x-kit::accordion.button>
    <x-kit::accordion.content class="px-3 pb-3">
        Orders ship within 2 business days.
    </x-kit::accordion.content>
</x-kit::accordion>
```

| Before (Blade / Vue / React)                            | After                                                                             |
| ------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `x-slot:button` / `#button` / `button`                  | `accordion.button`, or your own trigger, directly in the accordion                |
| `button="Shipping details"`                             | `accordion.button` with `class="w-full font-semibold"` and a `button.content`     |
| What is directly in the accordion                       | `accordion.content` / `AccordionContent`. **Outside of it, it is always visible** |
| `#button="{ expanded, toggle, trigger }"` (Vue)         | `v-slot="{ expanded, toggle, trigger }"` on `Accordion`                           |
| `button={({ expanded, toggle, trigger }) => …}` (React) | `children` of `Accordion`: `{({ expanded, toggle, trigger }) => …}`               |

You can set padding directly on `accordion.content`: it goes on an inner element, so it is hidden with the rest while closed.

To list the tags and accordions left to migrate:

```bash
grep -rnE '<x-kit::(tag|tag\.base|accordion)([ >]|$)|<(Tag|Accordion)([ >]|$)' resources
```

### Input groups are composed from parts too

```blade
<x-kit::input class="rounded-md">
    <x-kit::input.icon>
        <iconify-icon icon="lucide:search"></iconify-icon>
    </x-kit::input.icon>
    <input type="search" placeholder="Search" />
    <x-kit::button size="sm" color="black" class="rounded">
        <x-kit::button.content>Search</x-kit::button.content>
    </x-kit::button>
</x-kit::input>
```

Put your own `<input>` in `x-kit::input` / `InputGroup`, with icons, tags, buttons, selects or text before and after it. The group centers them, and a tag, button or select has the same space beside it as above and below it, whatever its size. Clicking an icon still focuses the input. `x-kit::input.base` / `Input` is unchanged.

| Before (Blade / Vue / React)                                  | After                                                  |
| ------------------------------------------------------------- | ------------------------------------------------------ |
| `x-slot:start` / `#start` / `start`                           | Directly in the group, before the `<input>`            |
| `x-slot:end` / `#end` / `end`                                 | Directly in the group, after the `<input>`             |
| `x-slot:icon` / `#icon` / `icon`                              | `input.icon` / `InputIcon`, right before the `<input>` |
| `x-slot:icon-right` / `#icon-right` / `iconRight`             | `input.icon` / `InputIcon`, right after the `<input>`  |
| `v-model` or `default-value` on `InputGroup` (Vue)            | On your own `<input>`                                  |
| `value`, `defaultValue` or `onChange` on `InputGroup` (React) | On your own `<input>`                                  |

- **There is no built-in input anymore:** in Vue and React, an `InputGroup` without an `<input>` in it is an empty box.
- Remove `items-center` from the group, and your own margins (`ml-1`, `mr-2`…) from the tags, buttons and selects in it: they would replace the automatic spacing.
- If you relied on add-ons being as tall as the group, add `items-stretch` to it.

To list the input groups to check:

```bash
grep -rnE '<(x-kit::input|InputGroup)([ >]|$)' resources
```

### Alerts are composed from parts too

```blade
<x-kit::alert color="rose" class="rounded-md">
    <x-kit::alert.icon>
        <iconify-icon icon="lucide:triangle-alert"></iconify-icon>
    </x-kit::alert.icon>
    <x-kit::alert.content>Payment failed. Please update your card.</x-kit::alert.content>
    <x-kit::button size="xs" color="transparent" class="rounded-md" aria-label="Dismiss">
        <x-kit::button.icon>
            <iconify-icon icon="lucide:x"></iconify-icon>
        </x-kit::button.icon>
    </x-kit::button>
</x-kit::alert>
```

It works like the button: `x-kit::alert.icon` / `AlertIcon` and `x-kit::alert.content` / `AlertContent`, which can hold anything, like a title, a text and actions. A tag, button or select directly in an alert has the same space beside it as above and below it, stays level with the first line, and doesn't make the alert taller.

| Before (Blade / Vue / React)           | After                                                    |
| -------------------------------------- | -------------------------------------------------------- |
| `x-slot:icon` / `#icon` / `icon`       | `alert.icon` / `AlertIcon`, before the content           |
| Text or elements directly in the alert | In `alert.content` / `AlertContent`, which already grows |

- The alert has the same padding on every side, and `alert.content` adds 4px on its left and right: `px-5` on an alert becomes `px-4`.
- There is no gap between what is directly in the alert anymore. Put several elements in one `alert.content`, with your own `flex` and `gap-*`.
- Remove `items-center` from the alert, and your own margins (`-my-1`…) from the buttons directly in it.

To list the alerts to check:

```bash
grep -rnE '<(x-kit::alert|Alert)([ >]|$)' resources
```

### Fields are composed from parts too

```blade
<x-kit::field>
    <x-kit::field.label for="email">Email</x-kit::field.label>
    <x-kit::input.base id="email" type="email" />
    <x-kit::field.help>We never share it.</x-kit::field.help>
    <x-kit::field.error error="email" />
</x-kit::field>

<x-kit::field.inline>
    <x-kit::field.content>
        <x-kit::field.label for="public">Public profile</x-kit::field.label>
        <x-kit::field.help>Anyone can see your name.</x-kit::field.help>
    </x-kit::field.content>
    <x-kit::switch id="public" />
</x-kit::field.inline>
```

`x-kit::field` / `Field` and `x-kit::field.inline` / `FieldInline` have no props or named slots anymore: they lay out what you put in them, in the order you write it. The label, help and error parts are unchanged. `x-kit::field.content` / `FieldContent` is new: it groups them beside the control in an inline field.

| Before (Blade / Vue / React)                   | After                                                                   |
| ---------------------------------------------- | ----------------------------------------------------------------------- |
| `label` prop or slot                           | `field.label` / `FieldLabel`, before the control                        |
| `for` / `for` / `htmlFor` on the field         | On `field.label` / `FieldLabel`                                         |
| `help` prop or slot                            | `field.help` / `FieldHelp`, after the control                           |
| `error` prop                                   | `error` on `field.error` / `FieldError`, after the help                 |
| `#error` (Vue), `renderError` (React)          | The content of `FieldError`                                             |
| `label`, `help` and `error` on an inline field | The same parts, in `field.content` / `FieldContent`, before the control |
| `tooltip` (Blade)                              | `x-tooltip.raw="…"` on the field                                        |
| `tooltip` (Vue and React)                      | The field in a `Tooltip`, with its `trigger` props on the field         |

**In Blade and Vue, a leftover prop gives no error:** the label, help or error message is just not displayed. To list the fields to check:

```bash
grep -rnE '<(x-kit::field(\.inline)?|Field|FieldInline)([ >]|$)' resources
```

### `range` and `range.tooltip` are now the containers

```blade
<x-kit::range class="rounded-full">
    <x-kit::range.input min="0" max="100" value="60" class="w-full" x-model="value" x-ref="input" />
    <x-kit::range.tooltip>
        <x-kit::range.tooltip.content class="rounded" />
    </x-kit::range.tooltip>
    <x-kit::range.progress />
</x-kit::range>
```

The container is now `x-kit::range` / `Range`, and the input in it is `x-kit::range.input` / `RangeInput`. In the same way, `x-kit::range.tooltip` / `RangeTooltip` is now what places the tooltip above the thumb, and the bubble in it is `x-kit::range.tooltip.content` / `RangeTooltipContent`. Only the names change: their props, and the other parts, are the same as before.

| Before (Blade / Vue and React)                             | After                                                  |
| ---------------------------------------------------------- | ------------------------------------------------------ |
| `x-kit::range` / `Range`                                   | `x-kit::range.input` / `RangeInput`                    |
| `x-kit::range.container` / `RangeContainer`                | `x-kit::range` / `Range`                               |
| `x-kit::range.tooltip` / `RangeTooltip`                    | `x-kit::range.tooltip.content` / `RangeTooltipContent` |
| `x-kit::range.tooltip.container` / `RangeTooltipContainer` | `x-kit::range.tooltip` / `RangeTooltip`                |
| `.el-range` in your CSS                                    | `.el-range-input`                                      |
| `.el-range-container` in your CSS                          | `.el-range`                                            |
| `.el-range-tooltip` in your CSS                            | `.el-range-tooltip-content`                            |
| `.el-range-tooltip-container` in your CSS                  | `.el-range-tooltip`                                    |

Rename the inputs and the tooltips first, then the containers, so you don't mix them up. **In Blade and Vue, a leftover `range` or `range.tooltip` gives no error:** it is now an empty container, so the input or the value is just not displayed. To list the ranges to rename:

```bash
grep -rnE '<(x-kit::range(\.tooltip)?(\.container)?|Range(Tooltip)?(Container)?)([ >]|$)' resources
```

**Published views:** delete `range/container.blade.php` and `range/tooltip/container.blade.php`, which are no longer used.

### Blade components have no `tooltip` prop

The `tooltip` prop is gone from `x-kit::button`, `button.copy`, `tag`, `select`, `field` and `field.inline`. Put `x-tooltip` on the component instead. As before, it needs the [Alpine tooltip plugin](https://github.com/ryangjchandler/alpine-tooltip), and an `x-data` around it.

```blade
<x-kit::tag x-tooltip.raw="Since 2 days">
    <x-kit::tag.content>Pending</x-kit::tag.content>
</x-kit::tag>

<x-kit::button.copy copy="secret" x-tooltip="{ content: copied ? 'Copied!' : 'Copy', hideOnClick: false }">
    <x-kit::button.content>Copy</x-kit::button.content>
</x-kit::button.copy>
```

| Before                                           | After                                                                                     |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| `tooltip="…"`                                    | `x-tooltip.raw="…"`                                                                       |
| `:tooltip="$text"`                               | `:x-tooltip.raw="$text"`, still without a tooltip when `$text` is `null`                  |
| `tooltip` and `tooltip-checked` on `button.copy` | `x-tooltip` with `copied`, as above. `hideOnClick: false` keeps it open to show "Copied!" |

`button.copy` had a tooltip by default, with the `actions.copy` and `actions.copied` translations. It has none now unless you add it: use `{{ Js::from(__('actions.copy')) }}` in `x-tooltip` to keep your translations (`@js()` doesn't work in a component's attributes).

**A leftover `tooltip` gives no error,** it is just not displayed. To find them:

```bash
grep -rnE '(^|[[:space:]]):?tooltip(-checked|Checked)?=' resources/views
```

### Sizes and colors are easier to customize

The CSS now has one place for the sizes and one for the colors, which every component reads. Except for the fixes above, components look the same as before.

**Change a size with a class,** on any component with a `size`, at a breakpoint too. Before, a class could only make a component bigger, and it had no effect on a select.

```blade
<x-kit::button size="sm" class="md:el-size-lg">
    <x-kit::button.content>Save</x-kit::button.content>
</x-kit::button>
```

**Add your own color** with four shades. It works with every component and variant, and as a `color-checked`:

```css
/* After the import of blade-kit */
@layer components.tokens {
    .el-color:where([data-color="brand"]),
    .el-color[data-color-checked="brand"]:has(:checked) {
        --el-color-400: var(--color-indigo-400);
        --el-color-500: var(--color-indigo-500);
        --el-color-600: var(--color-indigo-600);
        --el-color-800: var(--color-indigo-800);
    }
}
```

```blade
<x-kit::tag color="brand" variant="light">
    <x-kit::tag.content>New</x-kit::tag.content>
</x-kit::tag>
```

**Change one component everywhere** in `@layer components`. Your rules now always win over the ones of the kit:

```css
@layer components {
    .el-button {
        border-radius: var(--radius-lg);
    }
}
```

**Change one color of a component** with its variable. They all start with `--el-color-`, like `--el-color-bg`, `--el-color-fg`, `--el-color-ring` and `--el-color-hover-bg`:

```blade
<x-kit::button color="black" class="[--el-color-hover-bg:var(--color-indigo-600)]">
    <x-kit::button.content>Save</x-kit::button.content>
</x-kit::button>
```

There is nothing to do if you only use the components. If you use the classes of the kit in your own markup or CSS:

| Before                                                                           | After                                                                                                                                     |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `el-bg`, `el-ring`, `el-border` or `el-shadow` in your markup                    | Add `el-color`, which reads `data-color` and `data-variant`                                                                               |
| `el-text` in your markup                                                         | Add `el-size`, which reads `data-size`. `el-text` now sets the color of the text too                                                      |
| `el-color-sky`, `el-variant-light`                                               | `data-color="sky"`, `data-variant="light"`, with `el-color`                                                                               |
| `el-spacing`                                                                     | `el-size px-(--el-padding-x) py-(--el-padding)`                                                                                           |
| `el-button-icon`, `el-tag-icon`, `el-alert-icon`, `el-input-icon` in your markup | Add `el-icon`                                                                                                                             |
| `--el-bg`, `--el-fg`, `--el-ring`, `--el-hover-bg` and the other color variables | The same with `--el-color-`: `--el-color-bg`, `--el-color-fg`, `--el-color-ring`, `--el-color-hover-bg`… `--el-c-500` is `--el-color-500` |
| `--el-checked-bg`, `--el-checked-fg`, `--el-checked-accent`                      | `--el-color-bg`, `--el-color-fg`, `--el-color-ring` and `--el-color-border`, for example `has-checked:[--el-color-bg:…]`                  |
| `--el-switch-checked`                                                            | `--el-color-accent`                                                                                                                       |

To find them:

```bash
grep -rnE 'el-(bg|fg|text|placeholder|ring|border|shadow|hover|icon|shade|c-[0-9]|spacing|color|variant|checked|switch-checked|(button|tag|alert|input)-icon)' resources
```

Four details can change how your app looks:

- Rules you wrote for the kit in `@layer components` and that had no effect, because the kit had a more specific selector, now apply.
- A shadow you add to a colored input, select, textarea or badge, like `shadow-md`, is tinted with its color, as on buttons.
- If you already styled a `data-color` of your own, its text is white unless you set `--el-color-fg`. With a dark text, also set `--el-select-icon: initial`, or the arrow of its selects is white.
- If you changed the arrow of selects with `--background-image-select`, set `--background-image-select-white` too, for the colors with white text.

### Buttons are white by default

A button without a `color` used to have no background and take the text color around it. It is now white, with a 1px ring. This includes `button.copy` / `ButtonCopy`.

Add `color="transparent"` to the ones that should stay as they were, for example if you set the background yourself with a class. Accordion headers are `transparent` by default, so they look the same as before. If you put a `border` on a transparent one, give it a color too, like `border-gray-200`.

### The `base` size is now `md`

`md` is the default size of buttons, inputs, selects and textareas. It looks exactly like `base` did, so there is nothing to change if you never set the size.

`size="base"` and the `.el-size-base` class no longer exist, in any component: use `md` and `.el-size-md`. Nothing warns about a leftover `base`, it only loses its padding and text size. To find them:

```bash
grep -rnE "el-size-base|['\"]base['\"]" resources
```

## v3.18.0

### White components now have their own ring

`color="white"` components now draw a 1px inset ring in every variant, not only `elevated`, so you no longer need to add `ring-1 ring-inset` yourself.

```diff
- <x-kit::button color="white" class="rounded-md ring-1 ring-inset">Save</x-kit::button>
+ <x-kit::button color="white" class="rounded-md">Save</x-kit::button>
```

- Applies to buttons, tags, alerts, inputs, selects and textareas, in Blade, React and Vue. Badges and other colors are unchanged.
- **Input groups and selects are white by default**, as are React and Vue inputs, so they get the ring even without a `color`.
- Input cards, which are always white, get the ring too.
- The ring stays while a white button is checked, in the color of its checked state.
- Buttons that only turn white once checked (`color="transparent" color-checked="white"`) are unchanged.

### Migrating from v3.17

Update the package, then rebuild your assets. White components that already have `ring-1 ring-inset` look the same as before. Otherwise, check these cases:

| On a white component you have                 | What happens                   | What to do                                         |
| --------------------------------------------- | ------------------------------ | -------------------------------------------------- |
| No ring, on purpose                           | A 1px ring appears             | Add `ring-0`                                       |
| `border`                                      | The edge looks doubled         | Remove `border`, or add `ring-0`                   |
| A border on one side only, such as `border-b` | A ring appears all around      | Add `ring-0`                                       |
| `ring-1` or `ring-2` without `ring-inset`     | The ring moves inside the edge | Add `[--tw-ring-inset:initial]` to keep it outside |

White buttons with `variant-checked="elevated"` no longer need `ring-1 ring-inset` for their unchecked state.

## v3.17.0

### Elevated components now have their own ring

`variant="elevated"` now draws a 1px inset ring by default, so you no longer need to add `ring-1 ring-inset` yourself. The ring gives white and gray components a visible edge and lines up with the highlight along the top.

```diff
- <x-kit::button color="white" variant="elevated" class="rounded-md ring-1 ring-inset">Save</x-kit::button>
+ <x-kit::button color="white" variant="elevated" class="rounded-md">Save</x-kit::button>
```

- Applies to buttons, tags, alerts, inputs, selects and textareas, in Blade, React and Vue. Badges are unchanged.
- Buttons with `variant-checked="elevated"` get the ring while they are checked.
- `solid` and `light` are unchanged: their ring is still up to you.

### Migrating from v3.16

Update the package, then rebuild your assets:

```bash
composer update elegantly/blade-kit
npm run build
```

If your elevated components already have `ring-1 ring-inset`, they look the same as before. Otherwise, check these cases:

| On an elevated component you have         | What happens                               | What to do                                         |
| ----------------------------------------- | ------------------------------------------ | -------------------------------------------------- |
| `ring-1 ring-inset`                       | Nothing changes, the classes are redundant | Remove them when convenient                        |
| No ring, on purpose                       | A 1px ring appears                         | Add `ring-0`                                       |
| `border`                                  | The edge looks doubled                     | Remove `border`, or add `ring-0`                   |
| `ring-1` or `ring-2` without `ring-inset` | The ring moves inside the edge             | Add `[--tw-ring-inset:initial]` to keep it outside |
| A ring color, such as `ring-rose-500`     | It still applies                           | Nothing                                            |
| No `color`                                | The ring uses the text color               | Set a `color`, or add `ring-0`                     |

Keep `ring-1 ring-inset` on white buttons that only become elevated once checked (`color="white" variant-checked="elevated"`). They need it while unchecked.

### Upgrading from v3.15 or earlier

v3.16 also contained breaking changes that were not documented at the time.

**1. The `*-light` colors are now a variant (v3.16.0).** The old names no longer match any style, so these components lose their background and text color.

| Before                             | After                                         |
| ---------------------------------- | --------------------------------------------- |
| `color="sky-light"`                | `color="sky" variant="light"`                 |
| `color-checked="sky-light"`        | `color-checked="sky" variant-checked="light"` |
| `colorChecked="sky-light"` (React) | `colorChecked="sky" variantChecked="light"`   |
| `.el-color-sky-light`              | `.el-color-sky.el-variant-light`              |

The same goes for `gray`, `emerald`, `rose`, `purple`, `yellow` and `amber`. Commit your work first, then run this to update the attributes written as plain strings:

```bash
grep -rlE --null --include='*.blade.php' --include='*.vue' --include='*.tsx' --include='*.jsx' '(gray|sky|emerald|rose|purple|yellow|amber)-light' resources | xargs -0 perl -pi -e 's/(?<![\w:-])color(-checked|Checked)?="(gray|sky|emerald|rose|purple|yellow|amber)-light"/"color".($1\/\/"")."=\"$2\" variant".($1\/\/"")."=\"light\""/ge'
```

Then list what is left, such as dynamic values like `:color="$ok ? 'emerald-light' : 'rose-light'"`, and update it by hand:

```bash
grep -rnE '(gray|sky|emerald|rose|purple|yellow|amber)-light' resources
```

**2. Alerts are `light` by default (v3.16.0).** An alert with no color looks the same. An alert with a color, such as `color="rose"`, used to be solid and is now light. Add `variant="solid"` to keep the solid look.

**3. Built-in dark mode colors are gone (v3.16.0)** from the switch and from the hover state of black and white buttons. Add your own `dark:` classes if you relied on them.

**4. Focus outlines now use the browser's own focus ring (v3.16.2)** instead of one matching the component color. The `el-outline` class and the `--el-outline` variable are gone.

**Published views:** if you published the views, publish them again with `php artisan vendor:publish --tag="blade-kit-views" --force`, then reapply your changes, because `--force` overwrites them. Older copies don't output `data-variant`, so `light` and `elevated` have no effect on them.
