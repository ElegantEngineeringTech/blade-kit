<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React · Blade Kit</title>

    <script defer src="https://cdn.jsdelivr.net/npm/iconify-icon@2.3.0/dist/iconify-icon.min.js"></script>

    {{-- No @vitejs/plugin-react: Vite compiles TSX itself (see workbench/resources/js/react/tsconfig.json). --}}
    {{ Vite::useHotFile('vendor/blade-kit/blade-kit.hot')->useBuildDirectory('vendor/blade-kit')->withEntryPoints(['workbench/resources/js/react.ts']) }}
</head>

<body class="bg-gray-100 text-gray-900 antialiased">
    <div id="app"></div>
</body>

</html>
