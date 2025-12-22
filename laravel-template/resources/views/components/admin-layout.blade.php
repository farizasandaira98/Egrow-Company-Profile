@props([
  'title' => 'Admin',
  'subtitle' => null,
])

@include('admin.layout', [
  'title' => $title,
  'subtitle' => $subtitle,
  'slot' => $slot,
])

