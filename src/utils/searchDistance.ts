const miles = new Intl.NumberFormat('en-GB', {
  style: 'unit', unit: 'mile', unitDisplay: 'long', minimumFractionDigits: 1, maximumFractionDigits: 1,
});

export function distanceLabel(value: number) {
  const rounded = Math.round(value * 10) / 10;
  return rounded === 1 ? '1.0 mile away' : `${miles.format(value)} away`;
}

export function includeLocationResult(distance: number | null | undefined, radius?: number) {
  return radius === undefined || distance == null || (typeof distance === 'number' && distance >= 0 && distance <= radius);
}
