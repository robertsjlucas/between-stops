const labels = { parent: "", walks: "Walks", rides: "Rides", drives: "Drives" } as const;
type Brand = keyof typeof labels;

export function BrandLockup({ brand = "parent", inverse = false, compact = false }: {
  brand?: Brand;
  inverse?: boolean;
  compact?: boolean;
}) {
  return (
    <span className={`bts-lockup bts-lockup--${brand}${inverse ? " bts-lockup--inverse" : ""}${compact ? " bts-lockup--compact" : ""}`}>
      <img className="bts-lockup-mark" src={`/branding/bts-${brand}.svg`} alt="" width="52" height="52" />
      <span className="bts-lockup-wordmark">
        <span className="bts-lockup-name">Beyond the Stops</span>
        {labels[brand] && <span className="bts-lockup-product">{labels[brand]}</span>}
      </span>
    </span>
  );
}
