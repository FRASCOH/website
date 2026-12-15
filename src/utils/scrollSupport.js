export function supportsViewTimeline() {
  return (
    typeof window !== 'undefined' &&
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
  );
}

export function supportsScrollTimeline() {
  return (
    typeof window !== 'undefined' &&
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: scroll()) and (animation-range: entry)')
  );
}
