/* Verkablet – Coming soon
   Das Logo wird in ein Punktraster umgerechnet und reagiert auf die Maus. */

// ===== Einstellungen – hier anpassen =====
const CONFIG = {
  effekt: 'Abstossen',   // 'Abstossen', 'Linse' oder 'Pixel'
  raster: 9,             // Punktabstand in px (6–20)
  variation: 65,         // Unterschied der Punktgrössen in % (0–100)
  traegheit: 75,         // wie lange die Punkte nachschweben in % (0–100)
  radius: 150,           // Wirkungsbereich der Maus in px
  punktfarbe: '#000000',
  akzent: '#1F2BE0'      // Ultramarinblau
};

// Logo-Pfade aus verkablet-logo.svg (viewBox 189.57559 × 189.57559)
const LOGO_VIEWBOX = 189.57559;
const LOGO_PATHS = [
  'M84.99727,136.27818s13.56152-23.15869,13.88428-23.71631c.00049-.00098.08252-.14355.08252-.14355l.09375-.15381c.39355-.6416.78857-1.28174,1.19238-1.91602.31201-.49072.31201-.47217.62256-.96338l-.01855-.03516.01855.01758c.89355-1.36279,1.41211-2.99219,1.41211-4.74219,0-4.78223-3.87744-8.64209-8.65967-8.64209-1.7168-.02686-22.17773.02393-23.49365.02148-.43701-.00146-2.37509-.02246-2.81259-.01416l8.80615-11.29346c1.29932.84229,2.53516,1.78076,3.7959,2.67822.55322.39355,1.08936.80762,1.65039,1.19238,1.02393.69971,2.11475,1.53369,3.13525,2.24316,1.63672,1.13818,4.01221,1.64062,5.9585,1.19141,1.22461-.28223,2.36621-.88965,3.29834-1.73242.61816-.55859,1.33691-1.52441,1.84961-2.18262.37012-.4751.81201-1.146,1.19189-1.65186.09521-.12744.18848-.25537.27881-.38623.74512-1.0752,1.48438-2.15234,2.20166-3.24609.31836-.48584.65527-.95947.97461-1.44482l.05225-.08008c.57324-.88379,1.15039-1.76367,1.74414-2.63281,0-.00098.10791-.16064.10791-.16064.90283-1.37402,1.80029-2.74854,2.67969-4.13721.21875-.34473.45215-.68018.68018-1.01807.70898-1.05176,6.35938-9.79004,6.35938-9.79004l7.02002.74365c.54541.05762,1.021-.36914,1.02246-.91748l.01025-4.07227c.00146-.55371-.48096-.98438-1.03076-.92188l-6.5791.75195c-.01221-.05762-.02441-.11621-.03857-.17383-.11035-.45361-.31055-1.37988-2.16162-2.10303-.9668-.37744-2.03418-.43799-3.06445-.53955-2.59033-.25684-5.31006-.13184-7.83496.56445-1.03857.28662-2.04785,1.37695-2.20752,2.44189-.01123.07471-.01562.11816-.01562.11816l-7.3125-.02344.22786-1.33982c.21973-.02783.44043-.0498.66113-.07617,1.77197-.21191,3.10791-.45324,1.91326-2.0635-.28754-.38758-2.05176-2.4834-2.64941-3.15381-.77002-.86621-.77295-1.29199-1.18213-2.35889-.62402-1.62793-1.66895-3.08447-2.94434-4.26514-1.01025-.93506-2.21533-1.62061-3.49707-2.12305-2.42627-.95215-4.64697-1.16748-7.26367-.79541-.17041.02393-.34082.05469-.50977.08887-2.75781.56152-5.2959,1.92871-7.1748,4.03809-.87744.98438-1.50342,1.97803-2.04883,3.18164-.85645,1.89014-1.08057,3.75732-1.01221,5.81641.02393.70068.16553,1.62207.32471,2.29932.30566,1.30811.76855,2.18408.53418,3.60205-.14648.88428-.55176,1.7041-1.09668,2.41504-2.02832,2.64209-12.19434,17.17773-18.94287,26.85791-3.71289,5.3252-3.86475,12.35547-.38672,17.83789,3.7168,5.85791,8.43994,13.86572,8.64893,14.31299-2.0166.01318-13.8457.0166-14.89404.03174-1.78076.02588-3.54004.49707-5.01904,1.50391-.87646.5957-1.66895,1.31104-2.29004,2.17285-.80713,1.12012-7.93945,11.94336-10.77539,16.25146-.49805.75586.04248,1.76172.94775,1.76562,0,0,20.07959.03418,22.26367.02686.40137-.00098.80127-.00293,1.20264-.00586.49658-.00439.9917-.03076.9917-.67871,0-3.94727-5.0874-7.38086-8.18652-8.46289,3.71582-.01611,17.0293-.00488,19.85352-.01172,1.68359-.00439,3.27246.08008,4.9209-.22168,2.32861-.42676,4.41455-1.64893,5.89893-3.49268.81494-1.01172,1.32715-2.24414,1.53809-3.52588.30762-1.87598.0918-3.1377-.38184-5.01465-.11426-.45361-.24707-.90234-.3916-1.34717,0,0-4.02734-10.85352-4.57812-12.5708.27539-.02832,2.05283-.03906,2.32968-.04297,1.38721-.02051,2.77783-.00098,4.16504-.00342,4.44922-.0083,8.89746.00439,13.35449.00977-.54492.88428-15.02734,26.7832-18.89355,33.69873-.42383.75781.12891,1.68359.99707,1.68359,5.72949,0,22.40137-.00244,25.79834-.0127.38623-.00195.771-.00342,1.15723-.00635.47754-.00391.95508-.0293.95508-.65332,0-4.6001-7.20117-8.49805-9.45947-8.49805ZM82.79698,50.78111c1.08105,0,1.95703.87646,1.95703,1.95752s-.87598,1.95752-1.95703,1.95752c-1.08057,0-1.95703-.87646-1.95703-1.95752s.87646-1.95752,1.95703-1.95752ZM77.90196,68.47008c.08301-.01074.16553-.02051.24854-.0293.60742-.06104,1.21045-.12012,1.8125-.21387,1.4458-.22461,3.45654-.43213,5.00439-1.28418,1.3623-.74951,2.93896-2.25391,3.64258-3.68848l8.57764.00977.02197,2.64648c.00928,1.1543-.35645,2.28027-1.04199,3.20898-.71484.95215-1.4751,1.87012-2.18604,2.8252-.47363.63574-.97217,1.25244-1.4541,1.88135-.625.81543-1.25488,1.62598-1.88525,2.43701-.6626.85205-1.36133,1.68066-2.00098,2.5498-.92285-.78906-1.88379-1.53223-2.79883-2.33008-.70752-.61523-1.4541-1.18164-2.16064-1.79639-.57129-.49805-1.17285-.95117-1.7417-1.44629-.4248-.37158-.87109-.71436-1.30273-1.07764-.69434-.58447-1.39111-1.16357-2.09326-1.74023-.3374-.27832-.68213-.55127-1.01709-.83398-.13428-.11328-.34375-.27881-.3667-.46875-.0542-.45264.38477-.60303.7417-.64941Z',
  'M168.37657,122.18931c-1.25151-3.85854-3.80683-7.23479-7.3449-9.50666-6.23953-4.00654-14.36859-3.51721-20.37013.83774l-24.31182,17.64158c-.02637.01904-.05273.0376-.07959.05615-1.38232.93604-3.26172.57471-4.19775-.80713-.01807-.02686-.03564-.0542-.05322-.08154-.89111-1.41113-.46924-3.27783.94189-4.16895l36.99487-23.35852c7.9791-5.038,11.00949-16.05035,6.2792-24.21563-4.72926-8.1635-15.02196-11.22466-23.4518-6.94831-4.875,2.37402-8.9707,6.41699-14.4707,7.37793-1.68799.32617-3.23584,1.1416-4.39062,2.43555-.54004.61523-.94434,1.1582-1.3877,1.87598-.14844.23828-.29883.47754-.43164.72803-.89111,1.62549-1.73389,3.25244-2.67041,4.77979-1.104,1.70947-2.58301,3.26514-4.14355,4.53223-.46289.37598-.95068.71973-1.41162,1.09717-.9375.76904-1.47461,1.72656-1.25391,2.96582.26855,1.5083,1.3667,2.27441,2.8667,2.23242.37598-.01025.74072-.09424,1.10303-.18701,1.30078-.33057,2.58936-.71143,3.88672-1.05518.15723-.0415.31396-.08398.47119-.12646.00049,0,.18848-.05176.18848-.05176.79785-.21973,1.5918-.45459,2.39551-.66309.95996-.24023,1.9209-.48584,2.89111-.70654,1.97412-.41602,3.94678-.85205,5.94629-1.21729,2.30029-.43213,3.65186-1.02539,5.27344-2.82178,3.30029-3.60791,7.59863-5.86328,11.82275-8.01807,1.43994-.73047,3.19922-.20068,3.99609,1.20264.79688,1.40381.3501,3.18652-1.01514,4.04785l-37.37646,23.6001c-.16211.10205-.32227.20654-.48047.31396-8.13818,5.51318-10.26611,16.58008-4.75293,24.71826.10742.1582.21729.31543.33008.47021,5.77295,7.95605,16.90234,9.72559,24.8584,3.95264l24.64502-17.8833c.25635-.18604.54053-.33105.8418-.42871,1.58789-.51514,3.29248.354,3.80811,1.94189.09766.30127.14746.61621.14746.93311,0,1.66943-1.35352,3.02246-3.02246,3.02246h.47021c-5.67529,0-10.27637,4.60059-10.27637,10.27588v2.98396c0,.83729.67875,1.51605,1.51604,1.51605l8.13375.00006c1.03007,0,2.06383-.05993,3.07889-.23516,10.95474-1.89113,17.3093-12.88332,14.00618-23.05837ZM118.71007,88.52183c-1.08105,0-1.95752-.87646-1.95752-1.95752s.87646-1.95752,1.95752-1.95752,1.95752.87646,1.95752,1.95752-.87646,1.95752-1.95752,1.95752Z'
];

(function () {
  const canvas = document.getElementById('raster');
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const mouse = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, on: false };
  let mouseStrength = 0;
  let ripples = [];
  let grid = null;
  let W = 0, H = 0, DPR = 1, SP = 9;
  let introStart = 0, introEnd = 0;

  // ----- Maus / Touch -----
  function onMove(e) {
    const r = canvas.getBoundingClientRect();
    mouse.tx = e.clientX - r.left;
    mouse.ty = e.clientY - r.top;
    if (!mouse.on) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
    mouse.on = true;
  }
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', () => { mouse.on = false; });
  canvas.addEventListener('pointerdown', (e) => {
    onMove(e);
    ripples.push({ x: mouse.tx, y: mouse.ty, t: performance.now() / 1000 });
    if (ripples.length > 6) ripples.shift();
  });

  // ----- Grösse -----
  function resize(intro) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (w === W && h === H && !intro) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * DPR);
    canvas.height = Math.round(h * DPR);
    W = w; H = h;
    build(intro);
  }
  new ResizeObserver(() => resize(false)).observe(canvas);

  // ----- Logo in Punkte umrechnen -----
  function build(intro) {
    SP = Math.max(6, Math.min(20, Math.round(CONFIG.raster)));
    const L = Math.max(80, Math.round(Math.min(W * 0.72, H * 0.56)));
    const cx = W / 2, cy = H * 0.43;
    const lx = cx - L / 2, ly = cy - L / 2;

    const off = document.createElement('canvas');
    off.width = L; off.height = L;
    const o = off.getContext('2d', { willReadFrequently: true });
    o.scale(L / LOGO_VIEWBOX, L / LOGO_VIEWBOX);
    LOGO_PATHS.forEach((d) => o.fill(new Path2D(d)));
    const img = o.getImageData(0, 0, L, L).data;

    const cols = Math.ceil(W / SP) + 1, rows = Math.ceil(H / SP) + 1;
    const offX = (W - (cols - 1) * SP) / 2, offY = (H - (rows - 1) * SP) / 2;
    const half = SP / 2, step = Math.max(1, Math.floor(SP / 3));
    const dots = [];
    let maxDelay = 0;

    for (let r = 0; r < rows; r++) {
      for (let q = 0; q < cols; q++) {
        const x = offX + q * SP, y = offY + r * SP;
        const px = x - lx, py = y - ly;
        if (px <= -half || py <= -half || px >= L + half || py >= L + half) continue;
        // Abdeckung der Zelle messen (0–1) → bestimmt die Punktgrösse
        let sum = 0, cnt = 0;
        for (let yy = Math.floor(py - half); yy < py + half; yy += step) {
          for (let xx = Math.floor(px - half); xx < px + half; xx += step) {
            cnt++;
            if (xx >= 0 && yy >= 0 && xx < L && yy < L) sum += img[(yy * L + xx) * 4 + 3];
          }
        }
        const cov = cnt ? sum / (cnt * 255) : 0;
        if (cov < 0.06) continue;
        const delay = 0.15 + Math.hypot(x - cx, y - cy) / (L * 0.7) * 0.8 + Math.random() * 0.35;
        if (delay > maxDelay) maxDelay = delay;
        dots.push({
          hx: x, hy: y, cov,
          sx: Math.random() * W, sy: Math.random() * H, delay,
          rnd: Math.random(), ph: Math.random() * Math.PI * 2,
          ox: 0, oy: 0, vx: 0, vy: 0
        });
      }
    }
    grid = dots;
    introStart = intro && !reduce ? performance.now() / 1000 : -1e6;
    introEnd = maxDelay + 1.4;
  }

  // ----- Animation -----
  function frame(now) {
    if (!grid) return;
    const mode = CONFIG.effekt, R = CONFIG.radius;
    const vari = Math.max(0, Math.min(1, CONFIG.variation / 100));
    const tr = Math.max(0, Math.min(1, CONFIG.traegheit / 100));
    const spring = 0.12 - tr * 0.1, damp = 0.8 + tr * 0.12, push = 1 - tr * 0.4;

    mouse.x += (mouse.tx - mouse.x) * 0.25;
    mouse.y += (mouse.ty - mouse.y) * 0.25;
    mouseStrength += ((mouse.on ? 1 : 0) - mouseStrength) * 0.1;
    const mk = mouseStrength;
    const t = now - introStart;
    const inIntro = t < introEnd;
    ripples = ripples.filter((r) => now - r.t < 1.8);

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const pLogo = new Path2D(), pAcc = new Path2D();
    const maxR = SP * 0.46, TAU = Math.PI * 2;

    for (const d of grid) {
      let bx = d.hx, by = d.hy, grow = 1;
      if (inIntro) {
        let p = (t - d.delay) / 1.4; p = p < 0 ? 0 : p > 1 ? 1 : p;
        const e = 1 - Math.pow(1 - p, 3);
        bx = d.sx + (d.hx - d.sx) * e;
        by = d.sy + (d.hy - d.sy) * e;
        grow = 0.25 + 0.75 * e;
      }

      let heat = 0, fx = 0, fy = 0, lx = 0, ly = 0;
      if (mk > 0.01) {
        const dx = bx - mouse.x, dy = by - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const dist = Math.sqrt(d2) || 0.001, k = (1 - dist / R) * mk;
          heat = k;
          if (mode === 'Abstossen') { const f = k * k * 3.2 * push; fx += dx / dist * f; fy += dy / dist * f; }
          else if (mode === 'Linse') { lx = dx * k * 0.5; ly = dy * k * 0.5; }
        }
      }
      for (const rp of ripples) {
        const age = now - rp.t, rad = age * 650;
        const dx = bx - rp.x, dy = by - rp.y, dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
        const band = 1 - Math.abs(dist - rad) / 70;
        if (band > 0) {
          const a = band * (1 - age / 1.8);
          if (a > heat) heat = a;
          fx += dx / dist * a * 2.4; fy += dy / dist * a * 2.4;
        }
      }

      d.vx = (d.vx + fx + (lx - d.ox) * spring) * damp;
      d.vy = (d.vy + fy + (ly - d.oy) * spring) * damp;
      d.ox += d.vx; d.oy += d.vy;
      const x = bx + d.ox, y = by + d.oy;

      let r = maxR * Math.sqrt(d.cov) * grow;
      r *= 1 + vari * (d.rnd - 0.5) * 1.3;
      if (!reduce) {
        r *= 0.78 + 0.22 * Math.sin(now * 1.8 - (d.hx * 0.011 + d.hy * 0.007));
        r *= 1 + vari * 0.3 * Math.sin(now * 1.3 + d.ph);
      }
      if (mode === 'Linse') r *= 1 + heat * 1.1;

      if (mode === 'Pixel' && heat > 0.05) {
        const s = SP * 0.5 * Math.min(1, 0.55 + d.cov);
        pAcc.rect(x - s, y - s, 2 * s, 2 * s);
      } else if (heat > 0.55) {
        pAcc.moveTo(x + r, y); pAcc.arc(x, y, r, 0, TAU);
      } else {
        pLogo.moveTo(x + r, y); pLogo.arc(x, y, r, 0, TAU);
      }
    }

    ctx.fillStyle = CONFIG.punktfarbe;
    ctx.fill(pLogo);
    ctx.fillStyle = CONFIG.akzent;
    ctx.fill(pAcc);
  }

  resize(true);
  function loop(ms) { frame(ms / 1000); requestAnimationFrame(loop); }
  requestAnimationFrame(loop);
})();
