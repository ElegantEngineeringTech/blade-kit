@blaze(fold: true)

{{-- Takes two icons: the second one replaces the first one while `copied` --}}
<span {{ $attributes->class(['el-button-icon el-button-copy-icon el-icon']) }}>{{ $slot }}</span>
