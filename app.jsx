import React, { useState, useMemo } from "react";
import { Calendar, Clock, User, CheckCircle2, ChevronRight, ChevronLeft, Activity, Plus, Minus, Stethoscope, Bone, ClipboardList, ArrowRight } from "lucide-react";

/* ---------------- design tokens ---------------- */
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
  font-family: 'Zen Kaku Gothic New', sans-serif;
  color: var(--text);
  background: var(--sand);
  min-height: 100%;
  border-radius: 18px;
  overflow: hidden;
}
.clinic-app * { box-sizing: border-box; }
.num { font-family: 'Space Grotesk', 'Zen Kaku Gothic New', sans-serif; font-variant-numeric: tabular-nums; }

.shell { max-width: 880px; margin: 0 auto; padding: 22px 20px 40px; }

/* top bar */
.topbar { display:flex; align-items:center; justify-content:space-between; margin-bottom: 22px; flex-wrap: wrap; gap: 12px; }
.brand { display:flex; align-items:center; gap:10px; }
.brand-mark { width:38px; height:38px; border-radius:11px; background: var(--ink); display:flex; align-items:center; justify-content:center; color: var(--sand); flex-shrink:0; }
.brand-name { font-weight:900; font-size:16px; letter-spacing:0.02em; line-height:1.2; }
.brand-sub { font-size:11px; color: var(--text-soft); letter-spacing:0.04em; }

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
.hero-eyebrow { font-size:11px; letter-spacing:0.14em; color: #9FB3AC; text-transform:uppercase; margin-bottom:8px; font-weight:700; }
.hero-title { font-size:22px; font-weight:900; line-height:1.4; margin-bottom:10px; }
.hero-desc { font-size:13px; color:#C7D2CC; line-height:1.7; }
.hero-right { background: var(--white); border:1px solid var(--line); border-radius:16px; padding:18px; display:flex; flex-direction:column; align-items:center; justify-content:center; }
.gauge-label { font-size:12px; color: var(--text-soft); margin-top:4px; }
.gauge-value { font-size:15px; font-weight:900; margin-top:2px; }

/* stepper */
.steps { display:flex; align-items:center; gap:6px; margin-bottom:18px; }
.step-dot { width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; font-family:'Space Grotesk',sans-serif; background: var(--sand-deep); color: var(--text-soft); flex-shrink:0; }
.step-dot.active { background: var(--teal); color: var(--white); }
.step-dot.done { background: var(--ink); color: var(--sand); }
.step-line { flex:1; height:2px; background: var(--sand-deep); }
.step-caption { font-size:11px; color: var(--text-soft); margin-top:6px; text-align:center; }

.section-title { font-size:14px; font-weight:900; margin-bottom:12px; display:flex; align-items:center; gap:7px; }
.section-title svg { color: var(--teal); }

.chip-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(150px,1fr)); gap:10px; }
.chip { text-align:left; border:1.5px solid var(--line); background: var(--white); border-radius:12px; padding:12px 13px; cursor:pointer; font-family:inherit; transition: all .15s ease; }
.chip:hover { border-color: var(--teal); }
.chip.selected { border-color: var(--teal); background: var(--teal-soft); }
.chip-title { font-weight:700; font-size:13px; margin-bottom:3px; }
.chip-meta { font-size:11px; color: var(--text-soft); }
.chip:focus-visible { outline: 2px solid var(--teal); outline-offset:2px; }

.date-row { display:flex; gap:8px; overflow-x:auto; padding-bottom:4px; }
.date-pill { flex-shrink:0; width:66px; border:1.5px solid var(--line); background:var(--white); border-radius:12px; padding:10px 4px; text-align:center; cursor:pointer; font-family:inherit; }
.date-pill.selected { border-color:var(--ink); background: var(--ink); color: var(--sand); }
.date-pill .dow { font-size:10px; color: var(--text-soft); }
.date-pill.selected .dow { color:#9FB3AC; }
.date-pill .d { font-family:'Space Grotesk',sans-serif; font-size:18px; font-weight:700; margin-top:2px; }
.date-pill:focus-visible { outline: 2px solid var(--teal); outline-offset:2px; }

.slot-block { margin-bottom:14px; }
.slot-block-label { font-size:11px; font-weight:700; color: var(--text-soft); margin-bottom:8px; letter-spacing:0.04em; }
.slot-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(84px,1fr)); gap:8px; }
.slot-btn { border:1.5px solid var(--line); background: var(--white); border-radius:10px; padding:8px 6px; cursor:pointer; font-family:inherit; text-align:center; }
.slot-btn .t { font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:13px; }
.slot-btn .c { font-size:10px; color: var(--text-soft); margin-top:2px; }
.slot-btn.selected { border-color: var(--teal); background: var(--teal); }
.slot-btn.selected .t, .slot-btn.selected .c { color: var(--white); }
.slot-btn.full { opacity:0.4; cursor:not-allowed; }
.slot-btn:focus-visible { outline: 2px solid var(--teal); outline-offset:2px; }

.field { margin-bottom:14px; }
.field label { display:block; font-size:12px; font-weight:700; color: var(--text-soft); margin-bottom:6px; }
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
.confirm-sub { font-size:12px; color: var(--text-soft); }
.confirm-grid { display:grid; grid-template-columns: 1fr 1fr; gap:10px; margin: 18px 0; text-align:left; }
.confirm-item { background: var(--sand); border-radius:10px; padding:11px 13px; }
.confirm-item .k { font-size:10px; color: var(--text-soft); margin-bottom:2px; }
.confirm-item .v { font-size:13px; font-weight:700; }

/* my bookings */
.booking-row { display:flex; align-items:center; justify-content:space-between; padding:11px 0; border-bottom:1px solid var(--line); }
.booking-row:last-child { border-bottom:none; }
.booking-left { display:flex; align-items:center; gap:11px; }
.booking-num { font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:15px; color: var(--teal-dark); background: var(--teal-soft); border-radius:8px; padding:4px 9px; }
.booking-title { font-size:13px; font-weight:700; }
.booking-meta { font-size:11px; color: var(--text-soft); margin-top:2px; }
.status-badge { font-size:10px; font-weight:700; padding:4px 10px; border-radius:999px; white-space:nowrap; }
.status-予約済み { background: var(--sand-deep); color: var(--text-soft); }
.status-来院受付 { background: var(--amber-soft); color: #8A6A1E; }
.status-診察中 { background: var(--teal-soft); color: var(--teal-dark); }
.status-完了 { background: var(--ink); color: var(--sand); }

/* staff dashboard */
.stat-row { display:grid; grid-template-columns: repeat(4,1fr); gap:10px; }
@media (max-width:620px) { .stat-row { grid-template-columns: repeat(2,1fr); } }
.stat-card { background: var(--white); border:1px solid var(--line); border-radius:14px; padding:14px 15px; }
.stat-label { font-size:10.5px; color: var(--text-soft); font-weight:700; letter-spacing:0.03em; }
.stat-value { font-family:'Space Grotesk',sans-serif; font-size:26px; font-weight:700; margin-top:4px; }

.table-wrap { overflow-x:auto; }
table.queue { width:100%; border-collapse: collapse; font-size:13px; min-width:640px; }
table.queue th { text-align:left; font-size:10.5px; color: var(--text-soft); font-weight:700; padding:0 10px 8px; letter-spacing:0.03em; border-bottom:1.5px solid var(--line); }
table.queue td { padding:10px 10px; border-bottom:1px solid var(--line); vertical-align:middle; }
table.queue tr:last-child td { border-bottom:none; }
.qnum { font-family:'Space Grotesk',sans-serif; font-weight:700; }
.type-tag { font-size:10.5px; color: var(--text-soft); }
.advance-btn { font-family:inherit; font-size:11.5px; font-weight:700; border:1.5px solid var(--ink); background: transparent; color: var(--ink); border-radius:8px; padding:6px 11px; cursor:pointer; white-space:nowrap; }
.advance-btn:hover { background: var(--ink); color: var(--sand); }
.advance-btn:disabled { opacity:0.3; cursor:default; background:transparent; color:var(--text-soft); border-color:var(--line); }
.advance-btn:focus-visible { outline: 2px solid var(--teal); outline-offset:2px; }

.cap-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(150px,1fr)); gap:10px; }
.cap-cell { border:1.5px solid var(--line); border-radius:12px; padding:10px 12px; }
.cap-time { font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:13px; margin-bottom:6px; }
.cap-bar-bg { height:6px; border-radius:4px; background: var(--sand-deep); overflow:hidden; margin-bottom:8px; }
.cap-bar-fill { height:100%; border-radius:4px; }
.cap-controls { display:flex; align-items:center; justify-content:space-between; font-size:11px; color: var(--text-soft); }
.cap-controls .qty { font-family:'Space Grotesk',sans-serif; font-weight:700; color: var(--text); }
.icon-btn { width:22px; height:22px; border-radius:6px; border:1px solid var(--line); background:var(--white); display:flex; align-items:center; justify-content:center; cursor:pointer; }
.icon-btn:hover { border-color: var(--ink); }
`;

/* ---------------- data ---------------- */
const TYPES = [
  { id: "initial", label: "初診", duration: 30, meta: "問診票の記入を含みます" },
  { id: "revisit", label: "再診・経過観察", duration: 15, meta: "前回からの変化を確認" },
  { id: "rehab", label: "リハビリテーション", duration: 40, meta: "理学療法士による施術" },
  { id: "injury", label: "骨折・捻挫の処置", duration: 25, meta: "固定・処置が必要な方" },
  { id: "postop", label: "術後フォロー", duration: 20, meta: "手術後の経過観察" },
];

const MORNING = ["09:00", "09:20", "09:40", "10:00", "10:20", "10:40", "11:00", "11:20", "11:40"];
const AFTERNOON = ["14:00", "14:20", "14:40", "15:00", "15:20", "15:40", "16:00", "16:20", "16:40", "17:00", "17:20", "17:40"];
const DEFAULT_CAPACITY = 3;

const DOW = ["日", "月", "火", "水", "木", "金", "土"];

function buildDates(n) {
  const out = [];
  const base = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    out.push(d);
  }
  return out;
}
function dateKey(d) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function dateLabel(d) {
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

const STATUS_FLOW = ["予約済み", "来院受付", "診察中", "完了"];
const STATUS_NEXT_LABEL = { 予約済み: "受付する", 来院受付: "診察を開始", 診察中: "完了にする", 完了: null };

function seedAppointments(todayKey) {
  return [
    { id: 1, queueNumber: 1, name: "佐藤 陽子", typeId: "initial", date: todayKey, time: "09:00", note: "右膝の痛み", status: "完了" },
    { id: 2, queueNumber: 2, name: "田中 誠", typeId: "rehab", date: todayKey, time: "09:20", note: "肩リハビリ継続", status: "完了" },
    { id: 3, queueNumber: 3, name: "鈴木 舞", typeId: "revisit", date: todayKey, time: "09:40", note: "経過良好", status: "診察中" },
    { id: 4, queueNumber: 4, name: "高橋 健一", typeId: "injury", date: todayKey, time: "10:00", note: "足首捻挫の処置", status: "来院受付" },
    { id: 5, queueNumber: 5, name: "伊藤 さくら", typeId: "postop", date: todayKey, time: "10:20", note: "術後1ヶ月チェック", status: "来院受付" },
    { id: 6, queueNumber: 6, name: "渡辺 大輔", typeId: "rehab", date: todayKey, time: "10:40", note: "腰リハビリ", status: "予約済み" },
    { id: 7, queueNumber: 7, name: "山本 恵", typeId: "revisit", date: todayKey, time: "11:00", note: "", status: "予約済み" },
  ];
}

/* ---------------- goniometer gauge (signature element) ---------------- */
function Goniometer({ percent, size = 180 }) {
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
      <div className="gauge-label">現在の混雑状況（目安）</div>
    </div>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  const dates = useMemo(() => buildDates(7), []);
  const todayKey = dateKey(dates[0]);

  const [view, setView] = useState("patient");
  const [appointments, setAppointments] = useState(() => seedAppointments(todayKey));
  const [myIds, setMyIds] = useState([]);
  const [capOverrides, setCapOverrides] = useState({});

  // patient flow state
  const [step, setStep] = useState(1);
  const [selType, setSelType] = useState(null);
  const [selDateKey, setSelDateKey] = useState(todayKey);
  const [selTime, setSelTime] = useState(null);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [justBooked, setJustBooked] = useState(null);
  const [lastBooking, setLastBooking] = useState(null);

  // staff view date
  const [staffDateKey, setStaffDateKey] = useState(todayKey);

  const capacityFor = (dKey, time) => capOverrides[`${dKey}_${time}`] ?? DEFAULT_CAPACITY;

  const usedForSlot = (dKey, time) => appointments.filter((a) => a.date === dKey && a.time === time).length;

  const dayCongestion = (dKey) => {
    const allTimes = [...MORNING, ...AFTERNOON];
    let totalCap = 0, totalUsed = 0;
    allTimes.forEach((t) => {
      totalCap += capacityFor(dKey, t);
      totalUsed += appointments.filter((a) => a.date === dKey && a.time === t && a.status !== "完了").length;
    });
    if (totalCap === 0) return 0;
    return Math.min(100, Math.round((totalUsed / totalCap) * 100));
  };

  const resetFlow = () => {
    setStep(1); setSelType(null); setSelTime(null); setName(""); setNote(""); setJustBooked(null); setSelDateKey(todayKey);
  };

  const confirmBooking = () => {
    const nextNum = appointments.filter((a) => a.date === selDateKey).length + 1;
    const newAppt = {
      id: Date.now(),
      queueNumber: nextNum,
      name: name.trim() || "ご来院者",
      typeId: selType,
      date: selDateKey,
      time: selTime,
      note: note.trim(),
      status: "予約済み",
    };
    setAppointments((prev) => [...prev, newAppt]);
    setMyIds((prev) => [...prev, newAppt.id]);
    setJustBooked(newAppt);
    setLastBooking(newAppt);
    setStep(5);
  };

  // ステップ1から、直前に完了した予約の確認画面に戻る
  const backToLastBooking = () => {
    if (!lastBooking) return;
    setJustBooked(lastBooking);
    setStep(5);
  };

  // 予約完了画面から、内容を修正するために入力画面へ戻る（一度作成した予約は取り消して編集状態に戻す）
  const editLastBooking = () => {
    if (!justBooked) return;
    setAppointments((prev) => prev.filter((a) => a.id !== justBooked.id));
    setMyIds((prev) => prev.filter((id) => id !== justBooked.id));
    setJustBooked(null);
    setLastBooking(null);
    setStep(4);
  };

  const advanceStatus = (id) => {
    setAppointments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const idx = STATUS_FLOW.indexOf(a.status);
        const next = STATUS_FLOW[Math.min(idx + 1, STATUS_FLOW.length - 1)];
        return { ...a, status: next };
      })
    );
  };

  const adjustCapacity = (dKey, time, delta) => {
    setCapOverrides((prev) => {
      const key = `${dKey}_${time}`;
      const cur = prev[key] ?? DEFAULT_CAPACITY;
      return { ...prev, [key]: Math.max(0, Math.min(6, cur + delta)) };
    });
  };

  const typeById = (id) => TYPES.find((t) => t.id === id);

  const myBookings = appointments.filter((a) => myIds.includes(a.id)).sort((a, b) => (a.date + a.time > b.date + b.time ? 1 : -1));

  const todaysQueue = appointments
    .filter((a) => a.date === staffDateKey)
    .sort((a, b) => (a.time > b.time ? 1 : a.time < b.time ? -1 : a.queueNumber - b.queueNumber));

  const waitingCount = todaysQueue.filter((a) => a.status !== "完了").length;
  const inProgress = todaysQueue.filter((a) => a.status === "診察中").length;
  const avgWaitMin = Math.max(5, waitingCount * 9);

  return (
    <div className="clinic-app">
      <style>{STYLE}</style>
      <div className="shell">
        <div className="topbar">
          <div className="brand">
            <div className="brand-mark"><Bone size={19} /></div>
            <div>
              <div className="brand-name">サンプル整形外科</div>
              <div className="brand-sub">予約・待ち時間管理システム（プロトタイプ）</div>
            </div>
          </div>
          <div className="tabswitch">
            <button className={view === "patient" ? "active" : ""} onClick={() => setView("patient")}>患者予約</button>
            <button className={view === "staff" ? "active" : ""} onClick={() => setView("staff")}>スタッフ管理</button>
          </div>
        </div>

        {view === "patient" ? (
          <PatientView
            step={step} setStep={setStep}
            selType={selType} setSelType={setSelType}
            dates={dates} selDateKey={selDateKey} setSelDateKey={setSelDateKey}
            selTime={selTime} setSelTime={setSelTime}
            name={name} setName={setName}
            note={note} setNote={setNote}
            capacityFor={capacityFor} usedForSlot={usedForSlot}
            typeById={typeById}
            confirmBooking={confirmBooking}
            justBooked={justBooked}
            resetFlow={resetFlow}
            myBookings={myBookings}
            dayCongestion={dayCongestion}
            todayKey={todayKey}
            lastBooking={lastBooking}
            backToLastBooking={backToLastBooking}
            editLastBooking={editLastBooking}
          />
        ) : (
          <StaffView
            dates={dates} staffDateKey={staffDateKey} setStaffDateKey={setStaffDateKey}
            todaysQueue={todaysQueue} typeById={typeById} advanceStatus={advanceStatus}
            waitingCount={waitingCount} inProgress={inProgress} avgWaitMin={avgWaitMin}
            dayCongestion={dayCongestion}
            capacityFor={capacityFor} usedForSlot={usedForSlot} adjustCapacity={adjustCapacity}
          />
        )}
      </div>
    </div>
  );
}

/* ---------------- patient view ---------------- */
function PatientView(props) {
  const {
    step, setStep, selType, setSelType, dates, selDateKey, setSelDateKey, selTime, setSelTime,
    name, setName, note, setNote, capacityFor, usedForSlot, typeById, confirmBooking,
    justBooked, resetFlow, myBookings, dayCongestion, todayKey,
    lastBooking, backToLastBooking, editLastBooking,
  } = props;

  if (step === 5 && justBooked) {
    const t = typeById(justBooked.typeId);
    return (
      <div className="card confirm-wrap">
        <div className="confirm-icon"><CheckCircle2 size={26} /></div>
        <div className="hero-eyebrow" style={{ color: "#736E62" }}>予約が完了しました</div>
        <div className="confirm-num num">No. {String(justBooked.queueNumber).padStart(3, "0")}</div>
        <div className="confirm-sub">受付時にこの番号をお伝えください</div>
        <div className="confirm-grid">
          <div className="confirm-item"><div className="k">診療内容</div><div className="v">{t.label}</div></div>
          <div className="confirm-item"><div className="k">日時</div><div className="v">{selDateKey === todayKey ? "本日" : selDateKey} {justBooked.time}</div></div>
          <div className="confirm-item"><div className="k">お名前</div><div className="v">{justBooked.name}</div></div>
          <div className="confirm-item"><div className="k">所要時間目安</div><div className="v">約{t.duration}分</div></div>
        </div>
        <div className="btnrow" style={{ justifyContent: "center", gap: 10 }}>
          <button className="btn ghost" onClick={editLastBooking}><ChevronLeft size={15} /> 内容を修正する</button>
          <button className="btn primary" onClick={resetFlow}>別の予約を追加する <ArrowRight size={15} /></button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow">待ち時間を見える化</div>
          <div className="hero-title">診療の混雑状況を確認してから<br />来院時間を選べます。</div>
          <div className="hero-desc">診療内容・日付・時間帯を選ぶだけで、当日の待ち時間を最小限に。空き状況はリアルタイムで更新されます。</div>
        </div>
        <div className="hero-right">
          <Goniometer percent={dayCongestion(selDateKey)} />
        </div>
      </div>

      <div className="card">
        <Steps step={step} />

        {step === 1 && (
          <>
            <div className="section-title"><Stethoscope size={16} />診療内容を選択</div>
            <div className="chip-grid">
              {TYPES.map((t) => (
                <button
                  key={t.id}
                  className={`chip ${selType === t.id ? "selected" : ""}`}
                  onClick={() => setSelType(t.id)}
                  onDoubleClick={() => { setSelType(t.id); setStep(2); }}
                  title="ダブルクリックで選択して次へ進みます"
                >
                  <div className="chip-title">{t.label}</div>
                  <div className="chip-meta">約{t.duration}分 ・ {t.meta}</div>
                </button>
              ))}
            </div>
            <div className="btnrow">
              {lastBooking ? (
                <button className="btn ghost" onClick={backToLastBooking}><ChevronLeft size={15} /> 直前の予約確認に戻る</button>
              ) : <span />}
              <button className="btn primary" disabled={!selType} onClick={() => setStep(2)}>次へ <ChevronRight size={15} /></button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="section-title"><Calendar size={16} />来院日を選択</div>
            <div className="date-row">
              {dates.map((d) => {
                const k = dateKey(d);
                return (
                  <button
                    key={k}
                    className={`date-pill ${selDateKey === k ? "selected" : ""}`}
                    onClick={() => { setSelDateKey(k); setSelTime(null); }}
                    onDoubleClick={() => { setSelDateKey(k); setSelTime(null); setStep(3); }}
                    title="ダブルクリックで選択して次へ進みます"
                  >
                    <div className="dow">{DOW[d.getDay()]}</div>
                    <div className="d num">{d.getDate()}</div>
                  </button>
                );
              })}
            </div>
            <div className="btnrow">
              <button className="btn ghost" onClick={() => setStep(1)}><ChevronLeft size={15} /> 戻る</button>
              <button className="btn primary" onClick={() => setStep(3)}>次へ <ChevronRight size={15} /></button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="section-title"><Clock size={16} />時間帯を選択</div>
            <SlotSection label="午前" times={MORNING} dKey={selDateKey} selTime={selTime} setSelTime={setSelTime} capacityFor={capacityFor} usedForSlot={usedForSlot} goNext={() => setStep(4)} />
            <SlotSection label="午後" times={AFTERNOON} dKey={selDateKey} selTime={selTime} setSelTime={setSelTime} capacityFor={capacityFor} usedForSlot={usedForSlot} goNext={() => setStep(4)} />
            <div className="btnrow">
              <button className="btn ghost" onClick={() => setStep(2)}><ChevronLeft size={15} /> 戻る</button>
              <button className="btn primary" disabled={!selTime} onClick={() => setStep(4)}>次へ <ChevronRight size={15} /></button>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div className="section-title"><User size={16} />お客様情報</div>
            <div className="field">
              <label>お名前</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="例）山田 太郎" />
            </div>
            <div className="field">
              <label>症状・ご相談内容（任意）</label>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="例）3日前から右膝が痛みます" />
            </div>
            <div className="btnrow">
              <button className="btn ghost" onClick={() => setStep(3)}><ChevronLeft size={15} /> 戻る</button>
              <button className="btn primary" disabled={!name.trim()} onClick={confirmBooking}>予約を確定する <CheckCircle2 size={15} /></button>
            </div>
          </>
        )}
      </div>

      {myBookings.length > 0 && (
        <div className="card">
          <div className="section-title"><ClipboardList size={16} />あなたの予約</div>
          {myBookings.map((b) => {
            const t = typeById(b.typeId);
            return (
              <div className="booking-row" key={b.id}>
                <div className="booking-left">
                  <div className="booking-num num">{String(b.queueNumber).padStart(3, "0")}</div>
                  <div>
                    <div className="booking-title">{t.label}</div>
                    <div className="booking-meta">{b.date === todayKey ? "本日" : b.date} {b.time}</div>
                  </div>
                </div>
                <span className={`status-badge status-${b.status}`}>{b.status}</span>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

function Steps({ step }) {
  const labels = ["診療内容", "日付", "時間", "情報入力"];
  return (
    <div style={{ marginBottom: 18 }}>
      <div className="steps">
        {labels.map((l, i) => {
          const n = i + 1;
          const state = n < step ? "done" : n === step ? "active" : "";
          return (
            <React.Fragment key={l}>
              <div className={`step-dot ${state}`}>{n < step ? "✓" : n}</div>
              {i < labels.length - 1 && <div className="step-line" />}
            </React.Fragment>
          );
        })}
      </div>
      <div className="step-caption">{labels[Math.min(step - 1, 3)]}</div>
    </div>
  );
}

function SlotSection({ label, times, dKey, selTime, setSelTime, capacityFor, usedForSlot, goNext }) {
  return (
    <div className="slot-block">
      <div className="slot-block-label">{label}</div>
      <div className="slot-grid">
        {times.map((t) => {
          const cap = capacityFor(dKey, t);
          const used = usedForSlot(dKey, t);
          const remaining = Math.max(0, cap - used);
          const full = remaining === 0;
          return (
            <button
              key={t}
              className={`slot-btn ${selTime === t ? "selected" : ""} ${full ? "full" : ""}`}
              disabled={full}
              onClick={() => setSelTime(t)}
              onDoubleClick={() => { if (!full) { setSelTime(t); goNext && goNext(); } }}
              title="ダブルクリックで選択して次へ進みます"
            >
              <div className="t num">{t}</div>
              <div className="c">{full ? "満枠" : `残り${remaining}枠`}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- staff view ---------------- */
function StaffView(props) {
  const {
    dates, staffDateKey, setStaffDateKey, todaysQueue, typeById, advanceStatus,
    waitingCount, inProgress, avgWaitMin, dayCongestion, capacityFor, usedForSlot, adjustCapacity,
  } = props;

  const todayKey = dateKey(dates[0]);

  return (
    <>
      <div className="date-row" style={{ marginBottom: 16 }}>
        {dates.slice(0, 5).map((d) => {
          const k = dateKey(d);
          return (
            <button key={k} className={`date-pill ${staffDateKey === k ? "selected" : ""}`} onClick={() => setStaffDateKey(k)}>
              <div className="dow">{DOW[d.getDay()]}</div>
              <div className="d num">{d.getDate()}</div>
            </button>
          );
        })}
      </div>

      <div className="stat-row" style={{ marginBottom: 16 }}>
        <div className="stat-card">
          <div className="stat-label">本日の予約数</div>
          <div className="stat-value num">{todaysQueue.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">待ち人数</div>
          <div className="stat-value num">{waitingCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">診察中</div>
          <div className="stat-value num">{inProgress}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">平均待ち時間目安</div>
          <div className="stat-value num">{avgWaitMin}<span style={{ fontSize: 13, fontWeight: 700 }}>分</span></div>
        </div>
      </div>

      <div className="card" style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
        <Goniometer percent={dayCongestion(staffDateKey)} size={150} />
        <div style={{ flex: 1, minWidth: 220 }}>
          <div className="section-title" style={{ marginBottom: 6 }}><Activity size={16} />受付フロー</div>
          <div style={{ fontSize: 12.5, color: "var(--text-soft)", lineHeight: 1.8 }}>
            患者様が来院したら「受付する」を押してチェックインし、診察開始・完了まで進めてください。ステータスはリアルタイムで患者様側の一覧にも反映されます。
          </div>
        </div>
      </div>

      <div className="card">
        <div className="section-title"><ClipboardList size={16} />
          {staffDateKey === todayKey ? "本日" : staffDateKey} の予約一覧
        </div>
        <div className="table-wrap">
          <table className="queue">
            <thead>
              <tr>
                <th>番号</th>
                <th>時間</th>
                <th>患者名</th>
                <th>診療内容</th>
                <th>ステータス</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {todaysQueue.map((a) => {
                const t = typeById(a.typeId);
                const nextLabel = STATUS_NEXT_LABEL[a.status];
                return (
                  <tr key={a.id}>
                    <td className="qnum num">{String(a.queueNumber).padStart(3, "0")}</td>
                    <td className="num">{a.time}</td>
                    <td>{a.name}</td>
                    <td><span className="type-tag">{t.label}</span></td>
                    <td><span className={`status-badge status-${a.status}`}>{a.status}</span></td>
                    <td>
                      <button className="advance-btn" disabled={!nextLabel} onClick={() => advanceStatus(a.id)}>
                        {nextLabel || "対応完了"}
                      </button>
                    </td>
                  </tr>
                );
              })}
              {todaysQueue.length === 0 && (
                <tr><td colSpan={6} style={{ color: "var(--text-soft)", padding: "18px 10px" }}>この日の予約はまだありません。</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="section-title"><Clock size={16} />枠の空き状況・容量調整</div>
        <div className="cap-grid">
          {[...MORNING, ...AFTERNOON].map((t) => {
            const cap = capacityFor(staffDateKey, t);
            const used = usedForSlot(staffDateKey, t);
            const pct = cap === 0 ? 100 : Math.min(100, Math.round((used / cap) * 100));
            const color = pct >= 100 ? "#D9694F" : pct >= 60 ? "#C99A3A" : "#3F8F82";
            return (
              <div className="cap-cell" key={t}>
                <div className="cap-time num">{t}</div>
                <div className="cap-bar-bg"><div className="cap-bar-fill" style={{ width: `${pct}%`, background: color }} /></div>
                <div className="cap-controls">
                  <span>{used} / {cap} 枠使用</span>
                  <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                    <button className="icon-btn" onClick={() => adjustCapacity(staffDateKey, t, -1)}><Minus size={12} /></button>
                    <span className="qty">{cap}</span>
                    <button className="icon-btn" onClick={() => adjustCapacity(staffDateKey, t, 1)}><Plus size={12} /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}