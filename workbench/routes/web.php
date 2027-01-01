<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\View;

/**
 * Every Blade component showcased in the demo.
 * Each entry gets a square on the index grid and a dedicated page at /blade/{slug},
 * rendered from workbench/resources/views/blade/{slug}.blade.php.
 */
$components = [
    'button' => 'Button',
    'popover' => 'Popover',
    'accordion' => 'Accordion',
    'input' => 'Input',
    'textarea' => 'Textarea',
    'select' => 'Select',
    'checkbox' => 'Checkbox',
    'radio' => 'Radio',
    'switch' => 'Switch',
    'range' => 'Range',
    'input-card' => 'Input card',
    'choice' => 'Choice',
    'field' => 'Field',
    'alert' => 'Alert',
    'badge' => 'Badge',
    'tag' => 'Tag',
    'sizes' => 'Sizes',
    'colors' => 'Colors',
];

View::share('demoComponents', $components);

/**
 * Every value of the shared color and variant props (see resources/css/tokens/color.css),
 * used by the pages to showcase each combination in an x-demo.matrix.
 */
View::share('demoColors', ['white', 'black', 'gray', 'sky', 'emerald', 'rose', 'purple', 'yellow', 'amber', 'glass', 'transparent']);
View::share('demoVariants', ['solid', 'light', 'elevated']);

Route::get('/', function () {
    return view('blade.index');
})->name('blade.index');

Route::get('/blade/{component}', function (string $component) {
    return view("blade.{$component}");
})->whereIn('component', array_keys($components))->name('blade.show');

/**
 * The Vue demo is a single app: it reads the URL and renders the index grid
 * or the page of a component (see workbench/resources/js/vue/registry.ts).
 */
Route::get('/vue/{component?}', function () {
    return view('vue');
})->where('component', '[a-z-]+')->name('vue');

/**
 * The React demo mirrors the Vue one: a single app that reads the URL
 * (see workbench/resources/js/react/registry.ts).
 */
Route::get('/react/{component?}', function () {
    return view('react');
})->where('component', '[a-z-]+')->name('react');
