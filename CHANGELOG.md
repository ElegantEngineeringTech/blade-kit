# Changelog

All notable changes to `blade-kit` will be documented in this file.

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
