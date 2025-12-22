@props([
  'title' => 'Ergrow Technology Solutions',
  'description' => null,
])

@include('site.layout', [
  'title' => $title,
  'description' => $description,
  'slot' => $slot,
])

