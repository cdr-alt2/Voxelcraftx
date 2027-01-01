export function renderHeartsAndHunger(health, hunger) {
  const hEl = document.getElementById('mcHearts');
  const fEl = document.getElementById('mcHunger');

  if (hEl) {
    let html = '';
    for (let i = 0; i < 10; i++) {
      const v = health - i * 2;
      const l = v <= 0 ? '#2b1212' : '#e61919';
      const r = v >= 2 ? '#e61919' : '#2b1212';
      const s = v <= 0 ? 'none' : '#ff8a8a';
      html += '<svg width="16" height="16" viewBox="0 0 9 9" shape-rendering="crispEdges" style="display:inline-block">'
        + '<path d="M1 1h2v1h1v1h1V2h1V1h2v1h1v3H8v1H7v1H6v1H5v1H4V8H3V7H2V6H1V5H0V2h1V1z" fill="#000"/>'
        + '<path d="M1 2h2v1h1v1h1v4H4V7H3V6H2V5H1V2z" fill="' + l + '"/>'
        + '<path d="M6 2h2v3H7v1H6v1H5V4h1V3h0V2z" fill="' + r + '"/>'
        + '<rect x="2" y="2" width="1" height="1" fill="' + s + '"/>'
        + '</svg>';
    }
    hEl.innerHTML = html;
  }

  if (fEl) {
    let html = '';
    for (let i = 0; i < 10; i++) {
      const v = hunger - (9 - i) * 2;
      const m = v <= 0 ? '#2b1d12' : '#c96f28';
      const lm = v <= 0 ? '#2b1d12' : '#e89348';
      html += '<svg width="16" height="16" viewBox="0 0 9 9" shape-rendering="crispEdges" style="display:inline-block">'
        + '<path d="M4 0h3v1h1v1h1v3H8v1H7v1H5V6H4v1H3v1H1V7H0V5h1V4h1V3h1V1h1V0z" fill="#000"/>'
        + '<path d="M4 1h3v1h1v3H7v1H5V5H4V4H3V2h1V1z" fill="' + m + '"/>'
        + '<rect x="5" y="2" width="2" height="2" fill="' + lm + '"/>'
        + '<rect x="1" y="6" width="2" height="1" fill="#e8e0d5"/>'
        + '<rect x="2" y="5" width="1" height="1" fill="#e8e0d5"/>'
        + '</svg>';
    }
    fEl.innerHTML = html;
  }
}
