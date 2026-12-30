import React, { useState, useEffect } from "react";
import { Calendar, Clock, User, CheckCircle2, ChevronRight, ChevronLeft, Stethoscope, Bone, ClipboardList, ArrowRight } from "lucide-react";
import { initializeApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator, doc, onSnapshot, runTransaction } from "firebase/firestore";

const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700;900&family=Space+Grotesk:wght@500;600;700&display=swap');

.clinic-app {
  --ink: #1B2A38;
  --teal: #3F8F82;
  --teal-dark: #2C6D62;
  --teal-soft: #DCEAE6;
  --sand: #F3ECDD;
  --sand-deep: #E7DBC2;
  --coral: #D9694F;
  --coral-soft: #F5DFD6;
  --amber: #C99A3A;
  --amber-soft: #F1E4C5;
  --white: #FFFFFF;
  --text: #2A2A26;
  --text-soft: #736E62;
  --line: #D9CFB8;
  font-family: 'Zen Kaku Gothic New','Yu Gothic UI','Meiryo',sans-serif;
  color: var(--text);
  background: var(--sand);
  min-height: 100%;
  border-radius: 18px;
  overflow: hidden;
}
.clinic-app * { box-sizing: border-box; }
.num { font-family: 'Space Grotesk', 'Zen Kaku Gothic New','Yu Gothic UI','Meiryo',sans-serif; font-variant-numeric: tabular-nums; }

.shell { max-width: 880px; margin: 0 auto; padding: 22px 20px 40px; }

/* top bar */
.topbar { display:flex; align-items:center; justify-content:space-between; margin-bottom: 22px; flex-wrap: wrap; gap: 12px; }
.brand { display:flex; align-items:center; gap:10px; }
.brand-mark { width:38px; height:38px; border-radius:11px; background: var(--ink); display:flex; align-items:center; justify-content:center; color: var(--sand); flex-shrink:0; }
.brand-name { font-weight:900; font-size:16px; letter-spacing:0.02em; line-height:1.2; }
.brand-sub { font-size:13px; color: var(--text-soft); letter-spacing:0.04em; }

.tabswitch { display:flex; background: var(--white); border-radius: 999px; padding:4px; border:1px solid var(--line); }
.tabswitch button { border:none; background:transparent; padding:9px 18px; border-radius:999px; font-family:inherit; font-weight:700; font-size:13px; cursor:pointer; color:var(--text-soft); transition: all .18s ease; }
.tabswitch button.active { background: var(--ink); color: var(--sand); }
.tabswitch button:focus-visible { outline: 2px solid var(--teal); outline-offset:2px; }

/* card base */
.card { background: var(--white); border: 1px solid var(--line); border-radius: 16px; padding: 20px; }
.card + .card { margin-top: 16px; }

/* hero */
.hero { display:grid; grid-template-columns: 1.3fr 1fr; gap:18px; align-items:stretch; }
@media (max-width: 620px) { .hero { grid-template-columns: 1fr; } }
.hero-left { background: var(--ink); color: var(--sand); border-radius:16px; padding:24px; display:flex; flex-direction:column; justify-content:center; }
.hero-eyebrow { font-size:13px; letter-spacing:0.14em; color: #9FB3AC; text-transform:uppercase; margin-bottom:8px; font-weight:700; }
.hero-title { font-size:22px; font-weight:900; line-height:1.4; margin-bottom:10px; }
.hero-desc { font-size:13px; color:#C7D2CC; line-height:1.7; }
.hero-right { background: var(--white); border:1px solid var(--line); border-radius:16px; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:center; }
.gauge-label { font-size:13px; color: var(--text-soft); margin-top:4px; }
.gauge-value { font-size:15px; font-weight:900; margin-top:2px; }

/* stepper */
.steps { display:flex; align-items:center; gap:6px; margin-bottom:18px; }
.step-dot { width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:14px; font-weight:700; font-family:'Space Grotesk',sans-serif; background: var(--sand-deep); color: var(--text-soft); flex-shrink:0; }
.step-dot.active { background: var(--teal); color: var(--white); }
.step-dot.done { background: var(--ink); color: var(--sand); }
.step-line { flex:1; height:2px; background: var(--sand-deep); }
.step-caption { font-size:13px; color: var(--text-soft); margin-top:6px; text-align:center; }

.section-title { font-size:14px; font-weight:900; margin-bottom:12px; display:flex; align-items:center; gap:7px; }
.section-title svg { color: var(--teal); }

.chip-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(150px,1fr)); gap:10px; }
.chip { text-align:left; border:1.5px solid var(--line); background: var(--white); border-radius:12px; padding:12px 13px; cursor:pointer; font-family:inherit; transition: all .15s ease; }
.chip:hover { border-color: var(--teal); }
.chip.selected { border-color: var(--teal); background: var(--teal-soft); }
.chip-title { font-weight:700; font-size:14px; margin-bottom:3px; }
.chip-meta { font-size:13px; color: var(--text-soft); }
.chip:focus-visible { outline: 2px solid var(--teal); outline-offset:2px; }

.date-row { display:flex; gap:8px; overflow-x:auto; padding-bottom:4px; }
.date-pill { flex-shrink:0; width:66px; border:1.5px solid var(--line); background:var(--white); border-radius:12px; padding:10px 4px; text-align:center; cursor:pointer; font-family:inherit; }
.date-pill.selected { border-color:var(--ink); background: var(--ink); color: var(--sand); }
.date-pill .dow { font-size:13px; color: var(--text-soft); }
.date-pill.selected .dow { color:#9FB3AC; }
.date-pill .d { font-family:'Space Grotesk',sans-serif; font-size:18px; font-weight:700; margin-top:2px; }
.date-pill:focus-visible { outline: 2px solid var(--teal); outline-offset:2px; }

.slot-block { margin-bottom:14px; }
.slot-block-label { font-size:14px; font-weight:700; color: var(--text-soft); margin-bottom:8px; letter-spacing:0.04em; }
.slot-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(84px,1fr)); gap:8px; }
.slot-btn { border:1.5px solid var(--line); background: var(--white); border-radius:10px; padding:8px 6px; cursor:pointer; font-family:inherit; text-align:center; }
.slot-btn .t { font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:13px; }
.slot-btn .c { font-size:13px; color: var(--text-soft); margin-top:2px; }
.slot-btn.selected { border-color: var(--teal); background: var(--teal); }
.slot-btn.selected .t, .slot-btn.selected .c { color: var(--white); }
.slot-btn.full { opacity:0.4; cursor:not-allowed; }
.slot-btn:focus-visible { outline: 2px solid var(--teal); outline-offset:2px; }

.field { margin-bottom:14px; }
.field label { display:block; font-size:14px; font-weight:700; color: var(--text-soft); margin-bottom:6px; }
.field input, .field textarea { width:100%; border:1.5px solid var(--line); border-radius:10px; padding:10px 12px; font-family:inherit; font-size:13px; background: var(--white); }
.field input:focus, .field textarea:focus { outline:2px solid var(--teal); border-color:var(--teal); }
.field textarea { resize:vertical; min-height:64px; }

.btnrow { display:flex; justify-content:space-between; align-items:center; margin-top:18px; gap:10px; }
.btn { font-family:inherit; font-weight:700; font-size:13px; border-radius:11px; padding:11px 20px; cursor:pointer; border:none; display:inline-flex; align-items:center; gap:6px; }
.btn.primary { background: var(--ink); color: var(--sand); }
.btn.primary:disabled { opacity:0.35; cursor:not-allowed; }
.btn.ghost { background:transparent; color: var(--text-soft); border:1.5px solid var(--line); }
.btn:focus-visible { outline: 2px solid var(--teal); outline-offset:2px; }

/* confirmation */
.confirm-wrap { text-align:center; padding: 10px 0 4px; }
.confirm-icon { width:52px; height:52px; border-radius:50%; background: var(--teal-soft); color: var(--teal-dark); display:flex; align-items:center; justify-content:center; margin: 0 auto 14px; }
.confirm-num { font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:44px; letter-spacing:0.02em; margin: 6px 0; }
.confirm-sub { font-size:13px; color: var(--text-soft); }
.confirm-grid { display:grid; grid-template-columns: 1fr 1fr; gap:10px; margin: 18px 0; text-align:left; }
.confirm-item { background: var(--sand); border-radius:10px; padding:11px 13px; }
.confirm-item .k { font-size:13px; color: var(--text-soft); margin-bottom:2px; }
.confirm-item .v { font-size:14px; font-weight:700; }

/* my bookings */
.booking-row { display:flex; align-items:center; justify-content:space-between; padding:11px 0; border-bottom:1px solid var(--line); }
.booking-row:last-child { border-bottom:none; }
.booking-left { display:flex; align-items:center; gap:11px; }
.booking-num { font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:15px; color: var(--teal-dark); background: var(--teal-soft); border-radius:8px; padding:4px 9px; }
.booking-title { font-size:14px; font-weight:700; }
.booking-meta { font-size:13px; color: var(--text-soft); margin-top:2px; }
.status-badge { font-size:14px; font-weight:700; padding:4px 10px; border-radius:999px; white-space:nowrap; }
.status-予約済み { background: var(--sand-deep); color: var(--text-soft); }
.status-来院受付 { background: var(--amber-soft); color: #8A6A1E; }
.status-診察中 { background: var(--teal-soft); color: var(--teal-dark); }
.status-完了 { background: var(--ink); color: var(--sand); }

/* staff dashboard */
.stat-row { display:grid; grid-template-columns: repeat(4,1fr); gap:10px; }
@media (max-width:620px) { .stat-row { grid-template-columns: repeat(2,1fr); } }
.stat-card { background: var(--white); border:1px solid var(--line); border-radius:14px; padding:14px 15px; }
.stat-label { font-size:13px; color: var(--text-soft); font-weight:700; letter-spacing:0.03em; }
.stat-value { font-family:'Space Grotesk',sans-serif; font-size:26px; font-weight:700; margin-top:4px; }

.table-wrap { overflow-x:auto; }
table.queue { width:100%; border-collapse: collapse; font-size:13px; min-width:640px; }
table.queue th { text-align:left; font-size:13px; color: var(--text-soft); font-weight:700; padding:0 10px 8px; letter-spacing:0.03em; border-bottom:1.5px solid var(--line); }
table.queue td { padding:10px 10px; border-bottom:1px solid var(--line); vertical-align:middle; }
table.queue tr:last-child td { border-bottom:none; }
.qnum { font-family:'Space Grotesk',sans-serif; font-weight:700; }
.type-tag { font-size:13px; color: var(--text-soft); }
.advance-btn { font-family:inherit; font-size:14px; font-weight:700; border:1.5px solid var(--ink); background: transparent; color: var(--ink); border-radius:8px; padding:6px 11px; cursor:pointer; white-space:nowrap; }
.advance-btn:hover { background: var(--ink); color: var(--sand); }
.advance-btn:disabled { opacity:0.3; cursor:default; background:transparent; color:var(--text-soft); border-color:var(--line); }
.advance-btn:focus-visible { outline: 2px solid var(--teal); outline-offset:2px; }

.cap-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(150px,1fr)); gap:10px; }
.cap-cell { border:1.5px solid var(--line); border-radius:12px; padding:10px 12px; }
.cap-time { font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:14px; margin-bottom:6px; }
.cap-bar-bg { height:6px; border-radius:4px; background: var(--sand-deep); overflow:hidden; margin-bottom:8px; }
.cap-bar-fill { height:100%; border-radius:4px; }
.cap-controls { display:flex; align-items:center; justify-content:space-between; font-size:13px; color: var(--text-soft); }
.cap-controls .qty { font-family:'Space Grotesk',sans-serif; font-weight:700; color: var(--text); }
.icon-btn { width:22px; height:22px; border-radius:6px; border:1px solid var(--line); background:var(--white); display:flex; align-items:center; justify-content:center; cursor:pointer; }
.icon-btn:hover { border-color: var(--ink); }

.demo-bar{background:var(--amber-soft);color:#6B5014;font-size:13px;padding:9px 20px;text-align:center;}
.clinic-app{border-radius:0;min-height:100vh;}
.field .hint,.hint{font-size:13px;color:var(--text-soft);line-height:1.7;}
.field input,.field textarea{font-size:16px;}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
@media (max-width:620px){.two{grid-template-columns:1fr;}}
.err{background:var(--coral-soft);color:#8E3520;border-radius:10px;padding:11px 14px;font-size:14px;font-weight:700;margin-bottom:14px;}
.seg{display:flex;gap:8px;}.seg button{flex:1;}
.closed-note{padding:22px;text-align:center;background:var(--sand);border-radius:12px;font-size:14px;}
.date-pill.closed{opacity:.55;}
.date-pill .x{font-size:12px;margin-top:2px;color:var(--coral);font-weight:700;}
.date-pill.selected .x{color:#F0B7A8;}
.row-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end;}
.booking-row{gap:10px;flex-wrap:wrap;}
.advance-btn.danger{border-color:var(--coral);color:#A8432C;}
.advance-btn.danger:hover{background:var(--coral);color:#fff;}
.risk{display:inline-block;background:var(--coral-soft);color:#8E3520;border-radius:6px;font-size:12px;font-weight:700;padding:2px 7px;margin-top:3px;}
.walk{display:inline-block;background:var(--sand-deep);border-radius:6px;font-size:12px;font-weight:700;padding:2px 7px;margin-left:6px;}
.time-in{font-size:14px;padding:5px 6px;border:1.5px solid var(--line);border-radius:8px;font-family:inherit;}
.daygrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px 16px;}
.half{display:flex;align-items:center;gap:6px;}
.half .lab{width:48px;font-size:14px;font-weight:700;}
.cell{flex:1;border-radius:7px;font-size:12px;text-align:center;padding:7px 2px;border:1.5px solid var(--line);background:#fff;}
.cell.used{background:var(--teal);border-color:var(--teal);color:#fff;font-weight:700;}
.cell.walkin{border-style:dashed;background:var(--sand);}
.cell.walkin.used{background:var(--amber);border-color:var(--amber);color:#2A2A26;}
.wk{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;}
.wk button{width:42px;height:42px;padding:0;text-align:center;font-weight:700;font-size:14px;}
.select{font-size:15px;padding:9px 10px;border:1.5px solid var(--line);border-radius:10px;font-family:inherit;background:#fff;width:100%;}
.table-wrap{position:relative;}

.stat-value small{font-size:14px;margin-left:2px;font-weight:700;}
`;

/* 混雑メーター：整形外科の関節角度計（ゴニオメーター）がモチーフ */
function Goniometer({ percent, size = 180, label, closed }) {
  const cx = 100, cy = 104, r = 82;
  const angle = 180 * (1 - percent / 100); // 180=left(low) .. 0=right(high)
  const rad = (angle * Math.PI) / 180;
  const nx = cx + (r - 14) * Math.cos(rad);
  const ny = cy - (r - 14) * Math.sin(rad);

  const ticks = [];
  for (let a = 0; a <= 180; a += 15) {
    const rr = (a * Math.PI) / 180;
    const inner = r - 8, outer = r;
    ticks.push({
      x1: cx + inner * Math.cos(rr), y1: cy - inner * Math.sin(rr),
      x2: cx + outer * Math.cos(rr), y2: cy - outer * Math.sin(rr),
    });
  }

  let zoneColor = "#3F8F82", zoneText = "空いています";
  if (percent >= 70) { zoneColor = "#D9694F"; zoneText = "混雑しています"; }
  else if (percent >= 38) { zoneColor = "#C99A3A"; zoneText = "やや混雑"; }

  if (closed) { zoneColor = "#736E62"; zoneText = "休診日"; }

  return (
    <div style={{ textAlign: "center" }}>
      <svg width={size} height={size * 0.66} viewBox="0 0 200 132">
        <defs>
          <linearGradient id="gonio-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3F8F82" />
            <stop offset="50%" stopColor="#C99A3A" />
            <stop offset="100%" stopColor="#D9694F" />
          </linearGradient>
        </defs>
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="url(#gonio-grad)" strokeWidth="10" strokeLinecap="round" opacity="0.9" />
        {ticks.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="#B9AF95" strokeWidth="1.5" />
        ))}
        <circle cx={cx} cy={cy} r="5" fill="#1B2A38" />
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#1B2A38" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
      <div className="gauge-value" style={{ color: zoneColor }}>{zoneText}</div>
      <div className="gauge-label">{label}</div>
    </div>
  );
}

/* ================= 1. 診療の決まりごと（仕様書の機能1・機能3） ================= */
const TYPES = [
  { id: "initial", label: "初診", meta: "はじめて受診される方" },
  { id: "revisit", label: "再診・経過観察", meta: "前回からの変化を確認" },
  { id: "rehab", label: "リハビリテーション", meta: "1単位20分" },
  { id: "injury", label: "骨折・捻挫の処置", meta: "固定・処置が必要な方" },
  { id: "postop", label: "術後フォロー", meta: "手術後の経過観察" },
];
const SLOT_MIN = 20;                             // 20分単位（リハビリの1単位に合わせる）
const HOURS = [["09:00", "12:00"], ["14:00", "19:00"]]; // 受付可能時間
const GOAL_MIN = 30;                             // 成功を測る数字：予約時刻から30分以内
const DAYS_AHEAD = 14;
const DOW = ["日", "月", "火", "水", "木", "金", "土"];
const STATUS_FLOW = ["予約済み", "来院受付", "診察中", "完了"];
const NEXT_LABEL = { 予約済み: "受付する", 来院受付: "診察を開始", 診察中: "完了にする" };

const pad = (n) => String(n).padStart(2, "0");
const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const toTime = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const range = ([a, b]) => { const r = []; for (let m = toMin(a); m < toMin(b); m += SLOT_MIN) r.push(toTime(m)); return r; };
const MORNING = range(HOURS[0]);
const AFTERNOON = range(HOURS[1]);
const ALL_SLOTS = [...MORNING, ...AFTERNOON];
// 1時間に1枠（毎時40分）は、予約なしで来る人のために空けておく
const isWalkInSlot = (t) => toMin(t) % 60 === 40;
const BOOKABLE = ALL_SLOTS.filter((t) => !isWalkInSlot(t));
const WALKIN = ALL_SLOTS.filter(isWalkInSlot);

const dateKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const dateLabel = (k) => { const d = fromKey(k); return `${d.getMonth() + 1}月${d.getDate()}日（${DOW[d.getDay()]}）`; };
const nowTime = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const nextDays = (n) => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i); return dateKey(d); });
const typeLabel = (id) => TYPES.find((t) => t.id === id)?.label ?? "";

const isClosed = (db, k) => db.closedDows.includes(fromKey(k).getDay()) || db.closedDates.includes(k);
const isPast = (k, t) => k < dateKey(new Date()) || (k === dateKey(new Date()) && t <= nowTime());
const activeOn = (db, k) => db.appts.filter((a) => a.date === k && a.status !== "キャンセル");
const takenBy = (db, k, t, exceptId) => activeOn(db, k).find((a) => a.time === t && a.id !== exceptId);
const nextNumber = (db, k) => Math.max(0, ...db.appts.filter((a) => a.date === k).map((a) => a.no)) + 1;

/* ================= 2. データの保存 ================= */

function seed() {
  const db = { closedDows: [0], closedDates: [], appts: [] };
  const day = nextDays(DAYS_AHEAD).find((k) => !isClosed(db, k));
  const rows = [
    ["佐藤 陽子", "initial", "09:00", "右膝の痛み", "完了", "09:05"],
    ["田中 誠", "rehab", "09:20", "肩のリハビリ", "完了", "09:32"],
    ["中村 翔", "injury", "09:40", "足首の捻挫", "完了", "09:55", true],
    ["鈴木 舞", "revisit", "10:00", "経過良好", "完了", "10:34"],
    ["高橋 健一", "injury", "10:20", "指の固定の確認", "診察中", "10:38"],
    ["伊藤 さくら", "postop", "11:00", "術後1か月の確認", "来院受付", null],
    ["渡辺 大輔", "rehab", "11:20", "腰のリハビリ", "予約済み", null],
    ["山本 恵", "rehab", "14:00", "膝のリハビリ", "予約済み", null],
  ];
  db.appts = rows.map(([name, typeId, time, note, status, startedAt, walkIn], i) => ({
    id: `demo-${i + 1}`, no: i + 1, name, typeId, date: day, time, note, status, startedAt, walkIn: !!walkIn,
    patientId: typeId === "initial" || walkIn ? "" : String(1001 + i), temp: "36.5", risk: i === 5 ? "あり" : "なし",
  }));
  return db;
}
// 「できない理由」を文字で返したら書き込まない。それ以外は、書き換えた新しい内容を返す
function apply(cur, fn) {
  const next = JSON.parse(JSON.stringify(cur));
  const err = fn(next);
  if (typeof err === "string") return { err };
  const limit = new Date(); limit.setDate(limit.getDate() - 30);
  next.appts = next.appts.filter((a) => a.date >= dateKey(limit)); // 30日より前の予約は消す
  return { next };
}

const KEY = "clinic-booking-v4";
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 保存が使えない環境 */ } };

// A) 設定がないとき：このブラウザの中だけに保存する
function localStore() {
  let memory = read(KEY);
  if (!memory) { memory = seed(); write(KEY, memory); }
  let notify = () => {};
  const load = () => (memory = read(KEY) ?? memory);
  return {
    shared: false,
    subscribe(cb) {
      notify = () => cb(load());
      const f = (e) => { if (e.key === KEY || e.key === null) notify(); };
      window.addEventListener("storage", f); notify();
      return () => window.removeEventListener("storage", f);
    },
    async update(fn) {
      const { err, next } = apply(load(), fn);
      if (!err) { memory = next; write(KEY, next); }
      notify();
      return err ?? null;
    },
  };
}

// B) firebase-config.js に設定があるとき：Cloud Firestore で全員が同じデータを使う
function cloudStore(config) {
  const fs = getFirestore(initializeApp(config));
  if (window.FIRESTORE_EMULATOR) connectFirestoreEmulator(fs, "127.0.0.1", window.FIRESTORE_EMULATOR);
  const ref = doc(fs, "clinic", "demo");
  // トランザクション：読んでから書くまでの間に、ほかの人の書き込みがあれば最初からやり直す
  const update = async (fn) => {
    try {
      return await runTransaction(fs, async (tx) => {
        const snap = await tx.get(ref);
        const { err, next } = apply(snap.exists() ? snap.data() : seed(), fn);
        if (!err) tx.set(ref, next);
        return err ?? null;
      });
    } catch (e) {
      console.error(e);
      return "データベースに保存できませんでした。通信の状態を確認して、もう一度お試しください。";
    }
  };
  return {
    shared: true, update,
    subscribe(cb, onError) {
      return onSnapshot(ref, (snap) => {
        if (snap.exists()) { onError(""); cb(snap.data()); }
        else if (!snap.metadata.fromCache) update(() => {}).then((e) => e && onError(e)); // 初回だけ見本データを入れる
      }, (e) => { console.error(e); onError("データベースを読み込めませんでした。firebase-config.js の設定と、Firestoreのルールを確認してください。"); });
    },
  };
}
const store = window.FIREBASE_CONFIG?.apiKey ? cloudStore(window.FIREBASE_CONFIG) : localStore();

/* ================= 3. アプリ本体 ================= */
const EMPTY = { typeId: null, date: null, time: null, patientId: "", name: "", note: "", temp: "", risk: "なし" };

export default function App() {
  const [db, setDb] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [view, setView] = useState("patient");
  useEffect(() => store.subscribe(setDb, setLoadError), []); // ほかの端末での変更もすぐ届く
  useEffect(() => { // 10秒たっても読み込めないときは、理由の見当を伝える
    if (db) return;
    const t = setTimeout(() => setLoadError((e) => e || "データベースにつながりません。通信の状態と、firebase-config.js の設定を確認してください。"), 10000);
    return () => clearTimeout(t);
  }, [db]);
  const update = store.update;
  return (
    <div className="clinic-app">
      <style>{STYLE}</style>
      <div className="demo-bar">これは授業の課題として作った試作版です。架空のクリニックなので、実在の方の氏名や症状は入力しないでください。{store.shared && "入力した内容は、このページを開いた全員に見えます。"}</div>
      <div className="shell">
        <div className="topbar">
          <div className="brand">
            <div className="brand-mark"><Bone size={19} /></div>
            <div><div className="brand-name">サンプル整形外科</div><div className="brand-sub">クリニック予約システム</div></div>
          </div>
          <div className="tabswitch">
            <button className={view === "patient" ? "active" : ""} onClick={() => setView("patient")}>患者予約</button>
            <button className={view === "staff" ? "active" : ""} onClick={() => setView("staff")}>スタッフ管理</button>
          </div>
        </div>
        {loadError && <div className="err" role="alert">{loadError}</div>}
        {!db ? !loadError && <div className="card">読み込んでいます…</div> : view === "patient" ? <PatientView db={db} update={update} /> : <StaffView db={db} update={update} />}
        <div className="hint" style={{ textAlign: "center", marginTop: 18 }}>データの保存先：{store.shared ? "共有データベース（どの端末からも同じ予約が見えます）" : "このブラウザの中だけ"}</div>
      </div>
    </div>
  );
}

function congestion(db, k) {
  if (isClosed(db, k)) return 0;
  return Math.round((BOOKABLE.filter((t) => takenBy(db, k, t)).length / BOOKABLE.length) * 100);
}

function DateRow({ db, days, value, onPick, onDouble }) {
  return (
    <div className="date-row">
      {days.map((k) => {
        const d = fromKey(k), closed = isClosed(db, k);
        return (
          <button key={k} className={`date-pill ${value === k ? "selected" : ""} ${closed ? "closed" : ""}`}
            onClick={() => onPick(k)} onDoubleClick={() => !closed && onDouble && onDouble(k)}>
            <div className="dow">{d.getMonth() + 1}月</div>
            <div className="d num">{d.getDate()}</div>
            {closed ? <div className="x">{DOW[d.getDay()]}・休診</div> : <div className="dow" style={{ marginTop: 2 }}>{DOW[d.getDay()]}曜</div>}
          </button>
        );
      })}
    </div>
  );
}

/* ================= 4. 患者の画面 ================= */
function PatientView({ db, update }) {
  const days = nextDays(DAYS_AHEAD);
  // 最初に表示する日は、空いている時間が残っている一番早い日
  const firstOpen = days.find((k) => !isClosed(db, k) && BOOKABLE.some((t) => !isPast(k, t) && !takenBy(db, k, t))) ?? days[0];
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ ...EMPTY, date: firstOpen });
  const [editId, setEditId] = useState(null);
  const [doneId, setDoneId] = useState(null);
  const [cancelId, setCancelId] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [myIds, setMyIds] = useState(() => read(KEY + "-mine") ?? []); // どれが自分の予約かは、この端末だけが覚える
  const set = (p) => setForm((f) => ({ ...f, ...p }));
  const go = (n) => { setErr(""); setStep(n); };
  const reset = () => { setForm({ ...EMPTY, date: firstOpen }); setEditId(null); setDoneId(null); go(1); };

  const mine = db.appts.filter((a) => myIds.includes(a.id) && a.status !== "キャンセル")
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const closed = isClosed(db, form.date);

  const confirm = async () => {
    const temp = form.temp.trim();
    if (!form.name.trim()) return setErr("お名前を入力してください。");
    if (temp && !(Number(temp) >= 34 && Number(temp) <= 42)) return setErr("体温は34.0〜42.0の数字で入力してください。");
    const id = editId ?? `a-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setBusy(true);
    const e = await update((d) => {
      if (isClosed(d, form.date)) return "この日は休診になりました。別の日を選んでください。";
      if (isPast(form.date, form.time)) return "この時間は過ぎています。別の時間を選んでください。";
      if (takenBy(d, form.date, form.time, editId)) return "この時間は、先ほどほかの方の予約で埋まりました。別の時間を選んでください。";
      const data = { ...form, name: form.name.trim(), note: form.note.trim(), patientId: form.patientId.trim(), temp };
      if (editId) {
        const a = d.appts.find((x) => x.id === editId);
        if (!a || a.status !== "予約済み") return "この予約はすでに受付が済んでいるため、変更は受付へお申し出ください。";
        const no = a.date === form.date ? a.no : nextNumber(d, form.date);
        Object.assign(a, data, { no });
      } else {
        d.appts.push({ id, no: nextNumber(d, form.date), ...data, status: "予約済み", startedAt: null, walkIn: false });
      }
    });
    setBusy(false);
    if (e) { setErr(e); if (!e.startsWith("データベース")) { set({ time: null }); setStep(3); } return; }
    if (!editId) { const ids = [...myIds, id]; setMyIds(ids); write(KEY + "-mine", ids); }
    setEditId(null); setDoneId(id); go(5);
  };
  const startEdit = (a) => {
    setForm({ typeId: a.typeId, date: a.date, time: a.time, patientId: a.patientId, name: a.name, note: a.note, temp: a.temp, risk: a.risk });
    setEditId(a.id); setDoneId(null); setCancelId(null); go(2);
  };
  const doCancel = async (id) => {
    const e = await update((d) => {
      const a = d.appts.find((x) => x.id === id);
      if (!a || a.status !== "予約済み") return "この予約はすでに受付が済んでいるため、取り消しは受付へお申し出ください。";
      a.status = "キャンセル";
    });
    setCancelId(null);
    if (editId === id || doneId === id) reset();
    if (e) setErr(e);
  };

  const done = step === 5 && db.appts.find((a) => a.id === doneId);
  return (
    <>
      {done ? (
        <div className="card confirm-wrap">
          <div className="confirm-icon"><CheckCircle2 size={26} /></div>
          <div style={{ fontWeight: 900 }}>予約を受け付けました</div>
          <div className="confirm-num num">No. {String(done.no).padStart(3, "0")}</div>
          <div className="confirm-sub">来院時に、受付でこの番号をお伝えください</div>
          <div className="confirm-grid">
            <div className="confirm-item"><div className="k">日にち</div><div className="v">{dateLabel(done.date)}</div></div>
            <div className="confirm-item"><div className="k">時間</div><div className="v">{done.time}</div></div>
            <div className="confirm-item"><div className="k">お名前</div><div className="v">{done.name}</div></div>
            <div className="confirm-item"><div className="k">診療内容</div><div className="v">{typeLabel(done.typeId)}</div></div>
          </div>
          <button className="btn primary" onClick={reset}>別の予約を追加する <ArrowRight size={15} /></button>
        </div>
      ) : (
        <>
          <div className="hero">
            <div className="hero-left">
              <div className="hero-title">空いている時間を選んで、<br />院内での待ち時間を短く。</div>
              <div className="hero-desc">20分ごとに1人ずつ予約を受け付けています。</div>
            </div>
            <div className="hero-right"><Goniometer percent={congestion(db, form.date)} label={closed ? `${dateLabel(form.date)}は休診` : `${dateLabel(form.date)}の予約の埋まり具合`} closed={closed} /></div>
          </div>
          <div className="card" style={{ marginTop: 16 }}>
            {editId && <div className="hint" style={{ marginBottom: 12, fontWeight: 700 }}>予約を変更しています。確定するまで、元の予約は残ります。</div>}
            <Steps step={step} />
            {err && <div className="err" role="alert">{err}</div>}
            {step === 1 && (<>
              <div className="section-title"><Stethoscope size={16} />診療内容を選択</div>
              <div className="chip-grid">
                {TYPES.map((t) => (
                  <button key={t.id} className={`chip ${form.typeId === t.id ? "selected" : ""}`} onClick={() => set({ typeId: t.id })} onDoubleClick={() => { set({ typeId: t.id }); go(2); }}>
                    <div className="chip-title">{t.label}</div><div className="chip-meta">{t.meta}</div>
                  </button>))}
              </div>
              <div className="btnrow"><span /><button className="btn primary" disabled={!form.typeId} onClick={() => go(2)}>次へ <ChevronRight size={15} /></button></div>
            </>)}
            {step === 2 && (<>
              <div className="section-title"><Calendar size={16} />来院日を選択</div>
              <DateRow db={db} days={days} value={form.date} onPick={(k) => { if (k !== form.date) set({ date: k, time: null }); }} onDouble={() => go(3)} />
              {closed && <div className="err" style={{ marginTop: 14, marginBottom: 0 }}>この日は休診日です。別の日を選んでください。</div>}
              <div className="btnrow">
                <button className="btn ghost" onClick={() => (editId ? reset() : go(1))}><ChevronLeft size={15} /> {editId ? "変更をやめる" : "戻る"}</button>
                <button className="btn primary" disabled={closed} onClick={() => go(3)}>次へ <ChevronRight size={15} /></button>
              </div>
            </>)}
            {step === 3 && (<>
              <div className="section-title"><Clock size={16} />{dateLabel(form.date)}の時間を選択</div>
              {[["午前", MORNING], ["午後", AFTERNOON]].map(([l, times]) => (
                <div className="slot-block" key={l}>
                  <div className="slot-block-label">{l}</div>
                  <div className="slot-grid">
                    {times.filter((t) => !isWalkInSlot(t)).map((t) => {
                      const past = isPast(form.date, t), full = !!takenBy(db, form.date, t, editId), ng = past || full || closed;
                      return (
                        <button key={t} disabled={ng} className={`slot-btn ${form.time === t && !ng ? "selected" : ""} ${ng ? "full" : ""}`}
                          onClick={() => set({ time: t })} onDoubleClick={() => { set({ time: t }); go(4); }}>
                          <div className="t num">{t}</div><div className="c">{past ? "受付終了" : full ? "予約済み" : "空き"}</div>
                        </button>);
                    })}
                  </div>
                </div>))}
              <div className="hint">毎時40分は、予約なしで来られる方のために空けています。</div>
              <div className="btnrow">
                <button className="btn ghost" onClick={() => go(2)}><ChevronLeft size={15} /> 戻る</button>
                <button className="btn primary" disabled={!form.time || closed} onClick={() => go(4)}>次へ <ChevronRight size={15} /></button>
              </div>
            </>)}
            {step === 4 && (<>
              <div className="section-title"><User size={16} />患者様の情報</div>
              <div className="two">
                <div className="field"><label htmlFor="f-name">お名前（必須）</label><input id="f-name" value={form.name} onChange={(e) => set({ name: e.target.value })} placeholder="例）山田 太郎" /></div>
                <div className="field"><label htmlFor="f-id">診察券の番号（お持ちの方）</label><input id="f-id" value={form.patientId} onChange={(e) => set({ patientId: e.target.value })} placeholder="例）1024" /></div>
              </div>
              <div className="field"><label htmlFor="f-note">症状</label><textarea id="f-note" value={form.note} onChange={(e) => set({ note: e.target.value })} placeholder="例）3日前から右膝が痛みます" /></div>
              <div className="two">
                <div className="field"><label htmlFor="f-temp">今日の体温（℃）</label><input id="f-temp" inputMode="decimal" value={form.temp} onChange={(e) => set({ temp: e.target.value })} placeholder="例）36.5" /></div>
                <div className="field"><label>発熱・せき、感染症の方との接触</label>
                  <div className="seg">{["なし", "あり"].map((r) => <button key={r} className={`chip ${form.risk === r ? "selected" : ""}`} aria-pressed={form.risk === r} onClick={() => set({ risk: r })}>{r}</button>)}</div></div>
              </div>
              <div className="btnrow">
                <button className="btn ghost" onClick={() => go(3)}><ChevronLeft size={15} /> 戻る</button>
                <button className="btn primary" disabled={busy} onClick={confirm}>{editId ? "この内容に変更する" : "予約を確定する"} <CheckCircle2 size={15} /></button>
              </div>
            </>)}
          </div>
        </>
      )}
      {mine.length > 0 && (
        <div className="card" style={{ marginTop: 16 }}>
          <div className="section-title"><ClipboardList size={16} />あなたの予約</div>
          {mine.map((b) => (
            <div className="booking-row" key={b.id}>
              <div className="booking-left">
                <div className="booking-num num">{String(b.no).padStart(3, "0")}</div>
                <div><div className="booking-title">{dateLabel(b.date)} {b.time}</div><div className="booking-meta">{b.name}・{typeLabel(b.typeId)}</div></div>
              </div>
              <div className="row-actions">
                {b.status !== "予約済み" ? <span className={`status-badge status-${b.status}`}>{b.status}</span>
                  : cancelId === b.id ? (<>
                    <span className="hint">この予約を取り消しますか？</span>
                    <button className="advance-btn danger" onClick={() => doCancel(b.id)}>取り消す</button>
                    <button className="advance-btn" onClick={() => setCancelId(null)}>やめる</button></>)
                  : (<>
                    <button className="advance-btn" onClick={() => startEdit(b)}>変更</button>
                    <button className="advance-btn danger" onClick={() => setCancelId(b.id)}>キャンセル</button></>)}
              </div>
            </div>))}
        </div>)}
    </>
  );
}

function Steps({ step }) {
  const labels = ["診療内容", "日付", "時間", "情報入力"];
  return (
    <div style={{ marginBottom: 18 }}>
      <div className="steps">
        {labels.map((l, i) => (
          <React.Fragment key={l}>
            <div className={`step-dot ${i + 1 < step ? "done" : i + 1 === step ? "active" : ""}`}>{i + 1 < step ? "✓" : i + 1}</div>
            {i < labels.length - 1 && <div className="step-line" />}
          </React.Fragment>))}
      </div>
    </div>
  );
}

/* ================= 5. スタッフ・院長の画面 ================= */
function StaffView({ db, update }) {
  const days = nextDays(DAYS_AHEAD);
  const [k, setK] = useState(days.find((d) => !isClosed(db, d)) ?? days[0]);
  const [msg, setMsg] = useState("");
  const list = activeOn(db, k).sort((a, b) => a.time.localeCompare(b.time));
  const closed = isClosed(db, k);

  // 成功を測る数字：予約した人だけを対象に、予約時刻から診察開始までの差を見る
  const started = list.filter((a) => !a.walkIn && a.startedAt);
  const waits = started.map((a) => Math.max(0, toMin(a.startedAt) - toMin(a.time)));
  const ok = waits.filter((w) => w <= GOAL_MIN).length;
  const avg = waits.length ? Math.round(waits.reduce((x, y) => x + y, 0) / waits.length) : null;

  const [err, setErr] = useState("");
  const run = async (fn) => setErr((await update(fn)) ?? "");
  const advance = (id, from) => run((d) => {
    const a = d.appts.find((x) => x.id === id);
    if (!a || a.status !== from) return "この予約は、ほかの画面で先に変更されました。一覧を確認してください。";
    const i = STATUS_FLOW.indexOf(a.status);
    a.status = STATUS_FLOW[i + 1];
    if (a.status === "診察中") a.startedAt = a.date === dateKey(new Date()) ? nowTime() : a.time;
  });
  const setStarted = (id, v) => v && run((d) => { const a = d.appts.find((x) => x.id === id); if (a) a.startedAt = v; });

  return (
    <>
      <div className="card" style={{ marginBottom: 16 }}><DateRow db={db} days={days} value={k} onPick={(d) => { setK(d); setMsg(""); }} /></div>
      <div className="stat-row" style={{ marginBottom: 16 }}>
        <div className="stat-card"><div className="stat-label">予約・受付の人数</div><div className="stat-value num">{list.length}<small>人</small></div></div>
        <div className="stat-card"><div className="stat-label">来院して待っている人</div><div className="stat-value num">{list.filter((a) => a.status === "来院受付").length}<small>人</small></div></div>
        <div className="stat-card"><div className="stat-label">予約時刻からの平均待ち</div><div className="stat-value num">{avg === null ? "－" : <>{avg}<small>分</small></>}</div></div>
        <div className="stat-card"><div className="stat-label">{GOAL_MIN}分以内に診察開始</div><div className="stat-value num">{waits.length ? <>{ok}<small>／{waits.length}人</small></> : "－"}</div></div>
      </div>

      <div className="card">
        <div className="section-title"><ClipboardList size={16} />{dateLabel(k)}の予約一覧</div>
        {err && <div className="err" role="alert">{err}</div>}
        <div className="table-wrap">
          <table className="queue">
            <thead><tr><th>時間</th><th>番号</th><th>患者名</th><th>診療内容・症状</th><th>状態</th><th>診察開始</th><th>操作</th></tr></thead>
            <tbody>
              {list.map((a) => {
                const w = a.startedAt ? toMin(a.startedAt) - toMin(a.time) : null;
                return (
                  <tr key={a.id}>
                    <td className="num" style={{ fontWeight: 700 }}>{a.time}</td>
                    <td className="qnum num">{String(a.no).padStart(3, "0")}</td>
                    <td>{a.name}{a.walkIn && <span className="walk">予約なし</span>}<div className="type-tag">{[a.patientId && `診察券 ${a.patientId}`, a.temp && `${a.temp}℃`].filter(Boolean).join("・")}</div>{a.risk === "あり" && <span className="risk">感染の確認が必要</span>}</td>
                    <td>{typeLabel(a.typeId)}<div className="type-tag">{a.note}</div></td>
                    <td><span className={`status-badge status-${a.status}`}>{a.status}</span></td>
                    <td>{a.startedAt ? <><input type="time" className="time-in" aria-label={`${a.name}さんの診察開始時刻`} value={a.startedAt} onChange={(e) => setStarted(a.id, e.target.value)} />
                      {!a.walkIn && <div className="type-tag" style={w > GOAL_MIN ? { color: "#A8432C", fontWeight: 700 } : null}>{w > 0 ? `${w}分待ち` : "待ちなし"}</div>}</> : "－"}</td>
                    <td>{NEXT_LABEL[a.status] ? <button className="advance-btn" onClick={() => advance(a.id, a.status)}>{NEXT_LABEL[a.status]}</button> : "－"}</td>
                  </tr>);
              })}
              {!list.length && <tr><td colSpan={7} style={{ padding: "18px 10px" }}>{closed ? "休診日です。" : "この日の予約はまだありません。"}</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="hint" style={{ marginTop: 10 }}>診察開始の時刻は「診察を開始」を押した時刻が入ります。違うときは直せます。</div>
      </div>

      {!closed && <WalkIn db={db} k={k} update={update} />}

      {!closed && <div className="card">
        <div className="section-title"><Clock size={16} />枠の状況</div>
        <div className="hint" style={{ marginBottom: 12 }}>緑は予約あり、黄は予約なしの方の受付済み、点線は予約なしの方のための枠です。</div>
        <div className="daygrid">
          {ALL_SLOTS.filter((t) => toMin(t) % 60 === 0).map((h) => (
            <div className="half" key={h}><span className="lab num">{h}</span>
              {[0, 20, 40].map((p) => { const t = toTime(toMin(h) + p), u = takenBy(db, k, t); return <span key={t} className={`cell ${isWalkInSlot(t) ? "walkin" : ""} ${u ? "used" : ""}`}>{u ? u.name.split(" ")[0] : t.slice(3) + "分"}</span>; })}
            </div>))}
        </div>
      </div>}

      <Settings db={db} days={days} update={update} msg={msg} setMsg={setMsg} />
    </>
  );
}

function WalkIn({ db, k, update }) {
  const free = WALKIN.filter((t) => !takenBy(db, k, t) && !isPast(k, t));
  const [name, setName] = useState("");
  const [typeId, setType] = useState("initial");
  const [time, setTime] = useState("");
  const [msg, setMsg] = useState("");
  const sel = free.includes(time) ? time : free[0] ?? "";
  const add = async () => {
    if (!name.trim()) return setMsg("お名前を入力してください。");
    const e = await update((d) => {
      if (isClosed(d, k)) return "この日は休診日です。";
      if (takenBy(d, k, sel)) return "この枠は埋まりました。別の枠を選んでください。";
      d.appts.push({ id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, no: nextNumber(d, k), name: name.trim(), typeId, date: k, time: sel, note: "", patientId: "", temp: "", risk: "なし", status: "来院受付", startedAt: null, walkIn: true });
    });
    setMsg(e ?? ""); if (!e) { setName(""); setTime(""); }
  };
  return (
    <div className="card">
      <div className="section-title"><User size={16} />予約なしの方の受付</div>
      {msg && <div className="err" role="alert">{msg}</div>}
      {!free.length ? <div className="hint">この日に残っている「予約なし」の枠はありません。</div> : (
        <div className="two" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", alignItems: "end" }}>
          <div><label className="hint" htmlFor="w-name">お名前</label><input id="w-name" className="select" value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div><label className="hint" htmlFor="w-type">診療内容</label><select id="w-type" className="select" value={typeId} onChange={(e) => setType(e.target.value)}>{TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select></div>
          <div><label className="hint" htmlFor="w-time">枠</label><select id="w-time" className="select" value={sel} onChange={(e) => setTime(e.target.value)}>{free.map((t) => <option key={t}>{t}</option>)}</select></div>
          <button className="btn primary" style={{ justifyContent: "center" }} onClick={add}>受け付ける</button>
        </div>)}
    </div>
  );
}

function Settings({ db, days, update, msg, setMsg }) {
  const [date, setDate] = useState("");
  const [ask, setAsk] = useState(false);
  const today = days[0];
  const waiting = (d, f) => d.appts.filter((a) => a.date >= today && a.status !== "キャンセル" && a.status !== "完了" && f(a.date)).length;
  const toggleDow = async (i) => setMsg((await update((d) => {
    if (d.closedDows.includes(i)) { d.closedDows = d.closedDows.filter((x) => x !== i); return; }
    const n = waiting(d, (x) => fromKey(x).getDay() === i);
    if (n) return `${DOW[i]}曜日には予約が${n}件あるため、休診にする前に予約の移動が必要です。`;
    d.closedDows.push(i);
  })) ?? "");
  const addDate = async () => {
    if (!date) return setMsg("休診にする日を選んでください。");
    if (date < today) return setMsg("過ぎた日は休診に設定できません。");
    const e = await update((d) => {
      const n = waiting(d, (x) => x === date);
      if (n) return `${dateLabel(date)}には予約が${n}件あるため、休診にする前に予約の移動が必要です。`;
      if (!d.closedDates.includes(date)) d.closedDates = [...d.closedDates, date].sort();
    });
    setMsg(e ?? ""); if (!e) setDate("");
  };
  return (
    <div className="card">
      <div className="section-title"><Calendar size={16} />受付できる日と時間</div>
      {msg && <div className="err" role="alert">{msg}</div>}
      <div className="hint" style={{ marginBottom: 12 }}>受付時間：{HOURS.map((h) => h.join("〜")).join("、")}</div>
      <div className="hint" style={{ marginBottom: 6 }}>毎週の休診日（押すと切り替え）</div>
      <div className="wk">{DOW.map((w, i) => <button key={w} className={`chip ${db.closedDows.includes(i) ? "selected" : ""}`} aria-pressed={db.closedDows.includes(i)} onClick={() => toggleDow(i)}>{w}</button>)}</div>
      <div className="hint" style={{ marginBottom: 6 }}>臨時の休診日</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <input type="date" className="time-in" aria-label="臨時の休診日" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
        <button className="advance-btn" onClick={addDate}>休診にする</button>
        {db.closedDates.map((x) => <button key={x} className="advance-btn" onClick={async () => setMsg((await update((d) => { d.closedDates = d.closedDates.filter((y) => y !== x); })) ?? "")}>{dateLabel(x)} を解除</button>)}
      </div>
      <div style={{ borderTop: "1px solid var(--line)", marginTop: 18, paddingTop: 14, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        {ask ? <><span className="hint">入力した予約はすべて消えます。よろしいですか？</span>
          <button className="advance-btn danger" onClick={async () => { setAsk(false); setMsg((await update((d) => { Object.assign(d, seed()); })) ?? ""); }}>最初の状態に戻す</button>
          <button className="advance-btn" onClick={() => setAsk(false)}>やめる</button></>
          : <button className="advance-btn" onClick={() => setAsk(true)}>見本データに戻す</button>}
      </div>
    </div>
  );
}
