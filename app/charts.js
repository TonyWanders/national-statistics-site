// StatNaija charts: small hand-drawn canvas charts, no library, no network.
// drawBar(canvas, rows, opts) and drawLine(canvas, rows, opts) render a
// labelled chart with axes, gridlines and values. rows are {label, v} or
// {year, v}. opts: {unit, decimals, color, baseline} where baseline draws a
// zero line for series that cross zero.
const GREEN = "#0b5d3b";
const AMBER = "#e8a317";
const NAVY = "#1f4e79";
const MUTED = "#5b6b60";
const LINE = "#d9ddd5";

export function fmt(v, decimals) {
  return Number(v).toFixed(decimals === undefined ? 1 : decimals);
}

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.font = "12px Arial, Helvetica, sans-serif";
  return { ctx, w, h };
}

function axes(ctx, box, min, max, steps, unit) {
  ctx.strokeStyle = LINE;
  ctx.fillStyle = MUTED;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let i = 0; i <= steps; i++) {
    const v = min + ((max - min) * i) / steps;
    const y = box.y + box.h - (box.h * i) / steps;
    ctx.beginPath();
    ctx.moveTo(box.x, y);
    ctx.lineTo(box.x + box.w, y);
    ctx.stroke();
    ctx.fillText(fmt(v, 0) + (unit || ""), box.x - 6, y);
  }
}

export function drawBar(canvas, rows, opts) {
  const o = opts || {};
  const { ctx, w, h } = setup(canvas);
  const padL = 52, padR = 12, padT = 14, padB = 30;
  const box = { x: padL, y: padT, w: w - padL - padR, h: h - padT - padB };
  const max = Math.max.apply(null, rows.map(function (r) { return r.v; })) * 1.08;
  axes(ctx, box, 0, max, 4, o.unit || "");
  const slot = box.w / rows.length;
  const barW = Math.min(46, slot * 0.62);
  rows.forEach(function (r, i) {
    const x = box.x + slot * i + (slot - barW) / 2;
    const bh = (box.h * r.v) / max;
    const y = box.y + box.h - bh;
    ctx.fillStyle = i === rows.length - 1 ? AMBER : (o.color || GREEN);
    ctx.fillRect(x, y, barW, bh);
    ctx.fillStyle = "#16211b";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(fmt(r.v, o.decimals === undefined ? 1 : o.decimals), x + barW / 2, y - 4);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = "top";
    ctx.fillText(String(r.label !== undefined ? r.label : r.year), x + barW / 2, box.y + box.h + 6);
  });
}

export function drawLine(canvas, rows, opts) {
  const o = opts || {};
  const { ctx, w, h } = setup(canvas);
  const padL = 52, padR = 14, padT = 16, padB = 30;
  const box = { x: padL, y: padT, w: w - padL - padR, h: h - padT - padB };
  let min = Math.min.apply(null, rows.map(function (r) { return r.v; }));
  let max = Math.max.apply(null, rows.map(function (r) { return r.v; }));
  if (o.baseline) { min = Math.min(min, 0); max = Math.max(max, 0); }
  const span = (max - min) || 1;
  min -= span * 0.08;
  max += span * 0.12;
  axes(ctx, box, min, max, 4, o.unit || "");
  const xAt = function (i) { return box.x + (box.w * i) / (rows.length - 1); };
  const yAt = function (v) { return box.y + box.h - ((v - min) / (max - min)) * box.h; };
  if (o.baseline) {
    ctx.strokeStyle = "#a63a2e";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(box.x, yAt(0));
    ctx.lineTo(box.x + box.w, yAt(0));
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.strokeStyle = o.color || NAVY;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  rows.forEach(function (r, i) {
    if (i === 0) ctx.moveTo(xAt(i), yAt(r.v));
    else ctx.lineTo(xAt(i), yAt(r.v));
  });
  ctx.stroke();
  ctx.lineWidth = 1;
  rows.forEach(function (r, i) {
    ctx.fillStyle = o.color || NAVY;
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(r.v), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(r.v), 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#16211b";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(fmt(r.v, o.decimals === undefined ? 1 : o.decimals), xAt(i), yAt(r.v) - 8);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = "top";
    ctx.fillText(String(r.label !== undefined ? r.label : r.year), xAt(i), box.y + box.h + 6);
  });
}

export function drawHBar(canvas, rows, opts) {
  const o = opts || {};
  const { ctx, w, h } = setup(canvas);
  const padL = 110, padR = 56, padT = 10, padB = 10;
  const box = { x: padL, y: padT, w: w - padL - padR, h: h - padT - padB };
  const max = Math.max.apply(null, rows.map(function (r) { return r.v; })) * 1.12;
  const slot = box.h / rows.length;
  const barH = Math.min(30, slot * 0.6);
  rows.forEach(function (r, i) {
    const y = box.y + slot * i + (slot - barH) / 2;
    const bw = (box.w * r.v) / max;
    ctx.fillStyle = i === 0 ? GREEN : (i === 1 ? NAVY : "#3f8f66");
    ctx.fillRect(box.x, y, bw, barH);
    ctx.fillStyle = "#16211b";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(r.name, box.x - 8, y + barH / 2);
    ctx.textAlign = "left";
    ctx.fillText(fmt(r.v, 1) + "%", box.x + bw + 8, y + barH / 2);
  });
}
