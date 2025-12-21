export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-bg" />
      <div className="absolute inset-0 opacity-80 [background:radial-gradient(900px_circle_at_18%_6%,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_58%),radial-gradient(980px_circle_at_86%_18%,color-mix(in_srgb,var(--primary)_16%,transparent),transparent_58%)]" />
      <div className="absolute inset-0 opacity-70 [background:linear-gradient(to_right,color-mix(in_srgb,var(--border)_35%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_35%,transparent)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(circle_at_top,black,transparent_62%)]" />
    </div>
  );
}

