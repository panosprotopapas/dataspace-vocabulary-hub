import tinycolor from 'tinycolor2';

function getContrast(f: string, b: string) {
  const L1 = tinycolor(f).getLuminance();
  const L2 = tinycolor(b).getLuminance();
  return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
}

/*
 * Helper functions to find readable text color based on background
 * Adapted from: https://wunnle.com/dynamic-text-color-based-on-background
 */
export function getTextColor(bgColor: string) {
  const whiteContrast = getContrast(bgColor, '#ffffff');
  const blackContrast = getContrast(bgColor, '#000000');

  return whiteContrast > blackContrast ? '#ffffff' : '#000000';
}
