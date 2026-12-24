export function glofPeakM3s(volM3, hM = 30) {
  // Froehlich/Walder-O'Connor moraine-breach order-of-magnitude scaling (m³/s)
  return 0.607 * Math.pow(volM3, 0.295) * Math.pow(hM, 1.24);
}
export function waveArrivalMin(distKm, celerityMs = 7.5) {
  return (distKm * 1000) / (celerityMs * 60);
}
