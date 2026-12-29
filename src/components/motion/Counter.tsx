interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  minDigits?: number;
  className?: string;
}

/**
 * Count-up number, animated by the GSAP motion layer
 * (data-gsap-count) when scrolled into view. The final value is
 * server-rendered, so no-JS and reduced-motion visitors see it
 * immediately. Screen readers get the final value via sr-only text.
 */
export function Counter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  minDigits = 1,
  className,
}: CounterProps) {
  const label = `${prefix}${value.toFixed(decimals).padStart(minDigits, "0")}${suffix}`;
  return (
    <span className={className}>
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        data-gsap-count={value}
        data-gsap-prefix={prefix}
        data-gsap-suffix={suffix}
        data-gsap-decimals={decimals}
      >
        {label}
      </span>
    </span>
  );
}
