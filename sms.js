(() => {
  "use strict";

  /* ===================== CRISP SVG ICON LIBRARY ===================== */
  const ICONS = {
    cap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 4 5-6"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-14.07 7.07 1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>`,
    eyeOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>`,
    printer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
    building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    percent: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>`,
    checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
    score: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`
  };

  /* ===================== ENVIRONMENT IMAGES (Same Folder) ===================== */
  // Note: NO default profile/student avatar photos are used.
  // Every profile picture stays blank until the user uploads their own photo.
  const ENV_ASSETS = {
    dashboardBanner: "dashboard-banner.jpg"
  };

  const LEGACY_DEFAULT_AVATARS = new Set([
    "avatar-admin.jpg", "avatar-teacher.jpg", "avatar-student.jpg", "avatar-student-2.jpg",
    "avatar-admin.svg", "avatar-teacher.svg", "avatar-student.svg", "avatar-student-2.svg"
  ]);

  /* ===================== STORAGE KEYS ===================== */
  const KEYS = {
    settings: "sms_settings_v3",
    students: "sms_students_v3",
    legacyStudents: "students",
    users: "sms_users_v3",
    activity: "sms_activity_v3",
    notices: "sms_notices_v3",
    session: "sms_session_v3",
    theme: "sms_theme_v3",
    seenNotices: "sms_seen_notices_v3"
  };

  const TAB_ID = "tab_" + Math.random().toString(36).slice(2, 9);
  const channel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("sms_realtime_v3") : null;

  /* ===================== PURE-JS SHA-256 (Works on file://) ===================== */
  function sha256(ascii) {
    const rightRotate = (v, a) => (v >>> a) | (v << (32 - a));
    const maxWord = Math.pow(2, 32);
    let result = "";
    const words = [];
    const bitLen = ascii.length * 8;
    let hash = sha256.h = sha256.h || [];
    const k = sha256.k = sha256.k || [];
    let pc = k.length;
    const comp = {};
    for (let c = 2; pc < 64; c++) {
      if (!comp[c]) {
        for (let i = 0; i < 313; i += c) comp[i] = c;
        hash[pc] = (Math.pow(c, 0.5) * maxWord) | 0;
        k[pc++] = (Math.pow(c, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      if (j >> 8) return fallbackHash(ascii);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (bitLen / maxWord) | 0;
    words[words.length] = bitLen;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldH = hash;
      hash = hash.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const t1 = hash[7]
          + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
          + ((e & hash[5]) ^ (~e & hash[6]))
          + k[i]
          + (w[i] = i < 16 ? w[i] : (
            w[i - 16]
            + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
            + w[i - 7]
            + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
          ) | 0);
        const t2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
          + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(t1 + t2) | 0].concat(hash);
        hash[4] = (hash[4] + t1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldH[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        result += ((hash[i] >> (j * 8)) & 255).toString(16).padStart(2, "0");
      }
    }
    return result;
  }

  function fallbackHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  }

  const makeSalt = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const hashPassword = (pw, salt) => sha256(salt + "::" + pw + "::sms");

  /* ===================== STATE ===================== */
  let state = {
    settings: { institutionName: "Student Management System" },
    students: [],
    users: [],
    activity: [],
    notices: [],
    currentUser: null,
    activePage: "dashboard",
    viewMode: "table",
    filters: { search: "", course: "All", status: "All", sort: "default" },
    activityFilter: "All",
    userSearch: "",
    userRoleFilter: "All",
    regPhoto: "" // ALWAYS blank until user uploads their own photo
  };

  /* ===================== STORAGE & REAL-TIME SYNC ===================== */
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }

  function writeJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      toast("Browser storage is full. Try smaller photos or export a JSON backup.", "error");
    }
  }

  function sanitizeAvatar(val) {
    if (!val || LEGACY_DEFAULT_AVATARS.has(String(val))) return "";
    return String(val);
  }

  function loadAllData() {
    const savedSettings = readJSON(KEYS.settings, null);
    state.settings = savedSettings && savedSettings.institutionName
      ? savedSettings
      : { institutionName: "Student Management System" };

    let students = readJSON(KEYS.students, null);
    if (!Array.isArray(students)) {
      const legacy = readJSON(KEYS.legacyStudents, null);
      if (Array.isArray(legacy) && legacy.length > 0) {
        students = legacy.map(s => ({
          roll: Number(s.roll),
          name: String(s.name || ""),
          age: hasNum(s.age) ? Number(s.age) : null,
          course: String(s.course || ""),
          semester: hasNum(s.semester) ? Number(s.semester) : null,
          marks: hasNum(s.marks) ? Number(s.marks) : null,
          attendance: hasNum(s.attendance) ? Number(s.attendance) : null,
          email: s.email ? String(s.email) : "",
          phone: s.phone ? String(s.phone) : "",
          avatar: "",
          updatedAt: new Date().toISOString()
        }));
        writeJSON(KEYS.students, students);
      } else {
        students = [];
      }
    } else {
      // Strip any legacy default stock photo filenames so profile slots stay blank unless user uploaded one
      students = students.map(s => ({ ...s, avatar: sanitizeAvatar(s.avatar) }));
    }

    const users = readJSON(KEYS.users, []).map(u => ({
      ...u,
      avatar: sanitizeAvatar(u.avatar),
      loginCount: Number(u.loginCount || (u.lastLogin ? 1 : 0)),
      loginHistory: Array.isArray(u.loginHistory) ? u.loginHistory : (u.lastLogin ? [u.lastLogin] : [])
    }));

    state.students = students;
    state.users = users;
    state.notices = readJSON(KEYS.notices, []);
    state.activity = readJSON(KEYS.activity, []).map(a => ({ ...a, actorAvatar: sanitizeAvatar(a.actorAvatar) }));

    const rawSession = localStorage.getItem(KEYS.session) || sessionStorage.getItem(KEYS.session);
    if (rawSession) {
      try {
        const parsed = JSON.parse(rawSession);
        state.currentUser = state.users.find(u => u.id === parsed.userId && u.active !== false) || null;
      } catch { state.currentUser = null; }
    } else {
      state.currentUser = null;
    }
  }

  function persistAndBroadcast(key, val, type, message) {
    writeJSON(key, val);
    if (key === KEYS.students) {
      writeJSON(KEYS.legacyStudents, val.map(s => ({
        roll: s.roll, name: s.name, age: s.age, course: s.course, marks: s.marks
      })));
    }
    if (channel) {
      try { channel.postMessage({ sourceTab: TAB_ID, type, message, timestamp: Date.now() }); } catch {}
    }
    pulseLiveBadge();
  }

  function logActivity(category, text) {
    state.activity.unshift({
      id: "act_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      category,
      text,
      actorName: state.currentUser ? state.currentUser.name : "User",
      actorRole: state.currentUser ? state.currentUser.role : "student",
      actorAvatar: state.currentUser ? sanitizeAvatar(state.currentUser.avatar) : "",
      timestamp: new Date().toISOString()
    });
    if (state.activity.length > 120) state.activity.length = 120;
    writeJSON(KEYS.activity, state.activity);
  }

  function handleRemoteSync(packet) {
    if (!packet || packet.sourceTab === TAB_ID) return;
    loadAllData();
    applyBrandName();
    pulseLiveBadge();
    updateAuthStats();
    if (!state.currentUser) { showAuthView(); return; }
    const fresh = state.users.find(u => u.id === state.currentUser.id);
    if (!fresh || fresh.active === false) {
      signOut(true);
      toast("Your session ended because the account was updated or disabled.", "warning");
      return;
    }
    state.currentUser = fresh;
    renderSidebarUser();
    renderNav();
    updateNotifDot();
    renderCurrentPage();
    if (packet.message) toast("Live sync: " + packet.message, "live");
  }

  if (channel) channel.onmessage = e => handleRemoteSync(e.data);
  window.addEventListener("storage", e => {
    if ([KEYS.students, KEYS.users, KEYS.notices, KEYS.activity, KEYS.settings].includes(e.key)) {
      handleRemoteSync({ sourceTab: "storage_event", type: e.key, message: "Updated in another tab" });
    }
    if (e.key === KEYS.theme && e.newValue) applyTheme(e.newValue, false);
  });

  function pulseLiveBadge() {
    const pill = document.getElementById("liveSyncPill");
    if (!pill) return;
    pill.classList.remove("pulse-flash");
    void pill.offsetWidth;
    pill.classList.add("pulse-flash");
  }

  /* ===================== PHOTO UPLOAD COMPRESSION ===================== */
  function readImageAsDataURL(file, maxSize = 240) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) {
        reject(new Error("Please select a valid image file (JPG, PNG, or WebP)."));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.84));
        };
        img.onerror = () => reject(new Error("Could not load selected image."));
        img.src = String(reader.result);
      };
      reader.onerror = () => reject(new Error("Could not read file."));
      reader.readAsDataURL(file);
    });
  }

  /* ===================== BLANK AVATAR RENDERER ===================== */
  function renderAvatarHTML(photo, sizeClass = "avatar-slot-sm", extraClass = "", alt = "Profile photo") {
    const clean = sanitizeAvatar(photo);
    if (clean) {
      return `<div class="avatar-slot ${sizeClass} ${extraClass} has-photo"><img src="${escapeHTML(clean)}" alt="${escapeHTML(alt)}" /></div>`;
    }
    return `<div class="avatar-slot ${sizeClass} ${extraClass}" title="No photo uploaded" aria-label="No profile photo">${ICONS.user}</div>`;
  }

  function fillAvatarSlot(el, photo, alt = "Profile photo") {
    if (!el) return;
    const clean = sanitizeAvatar(photo);
    if (clean) {
      el.classList.add("has-photo");
      el.innerHTML = `<img src="${escapeHTML(clean)}" alt="${escapeHTML(alt)}" />`;
      const img = el.querySelector("img");
      img.addEventListener("error", () => {
        el.classList.remove("has-photo");
        el.innerHTML = ICONS.user;
      });
    } else {
      el.classList.remove("has-photo");
      el.innerHTML = ICONS.user;
    }
  }

  function hydrateStaticIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach(el => {
      const name = el.dataset.icon;
      if (ICONS[name]) el.innerHTML = ICONS[name];
    });
    const openBtn = document.getElementById("openSidebarBtn");
    const closeBtn = document.getElementById("closeSidebarBtn");
    if (openBtn && !openBtn.innerHTML.trim()) openBtn.innerHTML = ICONS.menu;
    if (closeBtn && !closeBtn.innerHTML.trim()) closeBtn.innerHTML = ICONS.x;
    root.querySelectorAll("[data-toggle-pw]").forEach(btn => {
      if (!btn.innerHTML.trim()) btn.innerHTML = ICONS.eye;
    });
  }

  /* ===================== HELPERS ===================== */
  const escapeHTML = v => String(v ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);

  const hasNum = v => v !== null && v !== undefined && v !== "" && Number.isFinite(Number(v));

  function getGrade(marks) {
    if (!hasNum(marks)) return "—";
    const m = Number(marks);
    if (m >= 90) return "A+";
    if (m >= 80) return "A";
    if (m >= 70) return "B";
    if (m >= 60) return "C";
    if (m >= 40) return "D";
    return "F";
  }

  function getGradePoint(marks) {
    if (!hasNum(marks)) return null;
    const m = Number(marks);
    if (m >= 90) return 10;
    if (m >= 80) return 9;
    if (m >= 70) return 8;
    if (m >= 60) return 7;
    if (m >= 40) return 6;
    return 0;
  }

  function getGradeBadgeClass(grade) {
    if (grade === "A+" || grade === "A") return "badge-success";
    if (grade === "B") return "badge-info";
    if (grade === "C" || grade === "D") return "badge-warning";
    if (grade === "F") return "badge-danger";
    return "badge-neutral";
  }

  function getMarksColor(marks) {
    if (!hasNum(marks)) return "#94a3b8";
    const m = Number(marks);
    if (m >= 80) return "#059669";
    if (m >= 60) return "#2563eb";
    if (m >= 40) return "#d97706";
    return "#dc2626";
  }

  function getAllCourses() {
    const set = new Set();
    state.students.forEach(s => { if (s.course && s.course.trim()) set.add(s.course.trim()); });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }

  function timeAgo(iso) {
    if (!iso) return "Never";
    const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
    if (diff < 10) return "Just now";
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  }

  function formatDateTime(iso) {
    if (!iso) return "—";
    return new Date(iso).toLocaleString(undefined, {
      day: "numeric", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
  }

  function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  }

  const getRoleLabel = r => r === "admin" ? "Admin / Principal" : r === "teacher" ? "Faculty" : "Student";
  const getRoleBadgeClass = r => r === "admin" ? "badge-purple" : r === "teacher" ? "badge-info" : "badge-primary";
  const canManageStudents = () => state.currentUser && (state.currentUser.role === "admin" || state.currentUser.role === "teacher");
  const isAdmin = () => state.currentUser && state.currentUser.role === "admin";

  function getLinkedStudent() {
    if (!state.currentUser) return null;
    if (state.currentUser.rollNumber) {
      const byRoll = state.students.find(s => Number(s.roll) === Number(state.currentUser.rollNumber));
      if (byRoll) return byRoll;
    }
    return state.students.find(s => s.email && s.email.toLowerCase() === state.currentUser.email.toLowerCase()) || null;
  }

  function computeMedian(nums) {
    if (!nums.length) return null;
    const s = [...nums].sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 === 0 ? (s[mid - 1] + s[mid]) / 2 : s[mid];
  }

  function computeStats() {
    const total = state.students.length;
    const graded = state.students.filter(s => hasNum(s.marks));
    const pending = total - graded.length;
    const passed = graded.filter(s => Number(s.marks) >= 40).length;
    const failed = graded.length - passed;
    const distinction = graded.filter(s => Number(s.marks) >= 75).length;
    const marksArr = graded.map(s => Number(s.marks));
    const avgMarks = marksArr.length ? marksArr.reduce((a, b) => a + b, 0) / marksArr.length : null;
    const medianMarks = computeMedian(marksArr);
    const withAtt = state.students.filter(s => hasNum(s.attendance));
    const avgAttendance = withAtt.length ? withAtt.reduce((sum, s) => sum + Number(s.attendance), 0) / withAtt.length : null;
    const lowAttendance = withAtt.filter(s => Number(s.attendance) < 75).length;
    const passRate = graded.length ? (passed / graded.length) * 100 : null;
    const sortedGraded = [...graded].sort((a, b) => Number(b.marks) - Number(a.marks));
    return {
      total, gradedCount: graded.length, pending, passed, failed, distinction,
      avgMarks, medianMarks, avgAttendance, lowAttendance, passRate,
      topper: sortedGraded[0] || null,
      lowest: sortedGraded[sortedGraded.length - 1] || null
    };
  }

  function applyBrandName() {
    const name = state.settings.institutionName || "Student Management System";
    document.title = name;
    const el1 = document.getElementById("authBrandName");
    const el2 = document.getElementById("sidebarBrandName");
    if (el1) el1.textContent = name;
    if (el2) el2.textContent = name;
  }

  function toast(message, type = "success") {
    const stack = document.getElementById("toastStack");
    const ico = type === "success" ? ICONS.checkCircle : type === "error" ? ICONS.alert : type === "warning" ? ICONS.alert : type === "live" ? ICONS.zap : ICONS.info;
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.innerHTML = `<span class="toast-ico">${ico}</span><span>${escapeHTML(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      el.style.opacity = "0";
      el.style.transform = "translateX(20px)";
      setTimeout(() => el.remove(), 260);
    }, 3600);
  }

  function bindBrokenImgFallback(root = document) {
    root.querySelectorAll(".avatar-slot img").forEach(img => {
      if (img.dataset.fbBound) return;
      img.dataset.fbBound = "1";
      img.addEventListener("error", () => {
        const slot = img.closest(".avatar-slot");
        if (slot) { slot.classList.remove("has-photo"); slot.innerHTML = ICONS.user; }
      });
    });
  }

  /* ===================== THEME & CLOCK ===================== */
  function applyTheme(theme, save = true) {
    const t = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    if (save) localStorage.setItem(KEYS.theme, t);
    const svg = t === "dark" ? ICONS.sun : ICONS.moon;
    const b1 = document.getElementById("themeToggleBtn");
    const b2 = document.getElementById("authThemeBtn");
    if (b1) b1.innerHTML = svg;
    if (b2) b2.innerHTML = svg;
  }

  const toggleTheme = () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");

  function updateClock() {
    const el = document.getElementById("liveClock");
    if (!el) return;
    el.textContent = new Date().toLocaleString(undefined, {
      weekday: "short", day: "numeric", month: "short",
      hour: "2-digit", minute: "2-digit", second: "2-digit"
    });
  }

  /* ===================== AUTH (LOGIN & REGISTER FOR ALL 3 ROLES) ===================== */
  function updateAuthStats() {
    const uEl = document.getElementById("authStatUsers");
    const sEl = document.getElementById("authStatStudents");
    const cEl = document.getElementById("authStatCourses");
    if (uEl) uEl.textContent = state.users.length;
    if (sEl) sEl.textContent = state.students.length;
    if (cEl) cEl.textContent = getAllCourses().length;
  }

  function showAuthError(msg) {
    const el = document.getElementById("authError");
    if (!msg) { el.classList.add("hidden"); el.textContent = ""; return; }
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function showAuthInfo(msg) {
    const el = document.getElementById("authInfo");
    if (!msg) { el.classList.add("hidden"); el.textContent = ""; return; }
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function switchAuthTab(tab) {
    showAuthError("");
    showAuthInfo("");
    document.querySelectorAll(".auth-tab").forEach(btn => {
      const active = btn.dataset.authTab === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const isLogin = tab === "login";
    document.getElementById("loginForm").classList.toggle("hidden", !isLogin);
    document.getElementById("registerForm").classList.toggle("hidden", isLogin);
    document.getElementById("authHeading").textContent = isLogin ? "Sign in to your account" : "Create your account";
    document.getElementById("authSubheading").textContent = isLogin
      ? "Access your portal as Student, Faculty, or Admin / Principal."
      : "Register as a Student, Faculty member, or Admin / Principal.";

    if (isLogin && state.users.length === 0) {
      showAuthInfo("No accounts registered yet. Switch to Register to create your Student, Faculty, or Admin / Principal login.");
    }
  }

  function syncRoleFields(role) {
    document.querySelectorAll(".role-option").forEach(lbl => {
      const radio = lbl.querySelector("input[type='radio']");
      lbl.classList.toggle("active", radio && radio.value === role);
    });
    document.getElementById("regStudentFields").classList.toggle("hidden", role !== "student");
    document.getElementById("regFacultyFields").classList.toggle("hidden", role !== "teacher");
    document.getElementById("regAdminFields").classList.toggle("hidden", role !== "admin");
  }

  function showAuthView() {
    document.getElementById("authView").classList.remove("hidden");
    document.getElementById("appView").classList.add("hidden");
    updateAuthStats();
    applyBrandName();
    fillAvatarSlot(document.getElementById("regPhotoPreview"), state.regPhoto);
    syncRoleFields(getSelectedRegRole());
    switchAuthTab("login");
  }

  function getSelectedRegRole() {
    const checked = document.querySelector("input[name='regRole']:checked");
    return checked ? checked.value : "student";
  }

  function completeSignIn(user, remember = true) {
    const now = new Date().toISOString();
    user.lastLogin = now;
    user.loginCount = Number(user.loginCount || 0) + 1;
    user.loginHistory = Array.isArray(user.loginHistory) ? user.loginHistory : [];
    user.loginHistory.unshift(now);
    if (user.loginHistory.length > 25) user.loginHistory.length = 25;

    state.currentUser = user;
    const payload = JSON.stringify({ userId: user.id, loginAt: now });
    localStorage.removeItem(KEYS.session);
    sessionStorage.removeItem(KEYS.session);
    if (remember) localStorage.setItem(KEYS.session, payload);
    else sessionStorage.setItem(KEYS.session, payload);

    writeJSON(KEYS.users, state.users);
    logActivity("Auth", `${user.name} signed in as ${getRoleLabel(user.role)}.`);
    persistAndBroadcast(KEYS.activity, state.activity, "auth_login", `${user.name} signed in`);

    state.activePage = user.role === "student" ? "portal" : "dashboard";
    showAppView();
    toast(`Welcome, ${user.name}!`, "success");
  }

  function signOut(silent = false) {
    if (state.currentUser && !silent) {
      logActivity("Auth", `${state.currentUser.name} signed out.`);
      persistAndBroadcast(KEYS.activity, state.activity, "auth_logout", null);
    }
    localStorage.removeItem(KEYS.session);
    sessionStorage.removeItem(KEYS.session);
    state.currentUser = null;
    document.getElementById("modalHost").innerHTML = "";
    showAuthView();
    if (!silent) toast("Signed out successfully.", "info");
  }

  function showAppView() {
    document.getElementById("authView").classList.add("hidden");
    document.getElementById("appView").classList.remove("hidden");
    applyBrandName();
    document.getElementById("topbarSearchWrap").classList.toggle("hidden", !canManageStudents());
    renderSidebarUser();
    renderNav();
    updateNotifDot();
    renderCurrentPage();
  }

  function bindAuthEvents() {
    document.querySelectorAll(".auth-tab").forEach(btn => btn.addEventListener("click", () => switchAuthTab(btn.dataset.authTab)));
    document.getElementById("goRegisterBtn").addEventListener("click", () => switchAuthTab("register"));
    document.getElementById("goLoginBtn").addEventListener("click", () => switchAuthTab("login"));

    document.querySelectorAll("input[name='regRole']").forEach(radio => {
      radio.addEventListener("change", () => syncRoleFields(radio.value));
    });

    document.querySelectorAll("[data-toggle-pw]").forEach(btn => {
      btn.addEventListener("click", () => {
        const inp = document.getElementById(btn.dataset.togglePw);
        const show = inp.type === "password";
        inp.type = show ? "text" : "password";
        btn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
        btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      });
    });

    // Optional photo upload on Register (stays BLANK otherwise)
    document.getElementById("regPhotoInput").addEventListener("change", async e => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        state.regPhoto = await readImageAsDataURL(file);
        fillAvatarSlot(document.getElementById("regPhotoPreview"), state.regPhoto);
        document.getElementById("regPhotoRemoveBtn").classList.remove("hidden");
      } catch (err) { toast(err.message, "error"); }
    });

    document.getElementById("regPhotoRemoveBtn").addEventListener("click", () => {
      state.regPhoto = "";
      document.getElementById("regPhotoInput").value = "";
      fillAvatarSlot(document.getElementById("regPhotoPreview"), "");
      document.getElementById("regPhotoRemoveBtn").classList.add("hidden");
    });

    // Login submit
    document.getElementById("loginForm").addEventListener("submit", e => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const pw = document.getElementById("loginPassword").value;
      const roleHint = document.getElementById("loginRoleHint").value;
      const remember = document.getElementById("rememberMe").checked;

      const user = state.users.find(u => u.email.toLowerCase() === email);
      if (!user) return showAuthError("No registered account found with that email address.");
      if (roleHint !== "any" && user.role !== roleHint) {
        return showAuthError(`This email is registered as ${getRoleLabel(user.role)}, not ${getRoleLabel(roleHint)}.`);
      }
      if (user.active === false) return showAuthError("This account has been disabled by an administrator.");
      if (hashPassword(pw, user.salt) !== user.passwordHash) return showAuthError("Incorrect password. Please try again.");

      showAuthError("");
      showAuthInfo("");
      completeSignIn(user, remember);
    });

    // Register submit (Student / Faculty / Admin & Principal)
    document.getElementById("registerForm").addEventListener("submit", e => {
      e.preventDefault();
      const role = getSelectedRegRole();
      const name = document.getElementById("regName").value.trim();
      const phone = document.getElementById("regPhone").value.trim();
      const email = document.getElementById("regEmail").value.trim().toLowerCase();
      const pw = document.getElementById("regPassword").value;
      const confirmPw = document.getElementById("regConfirm").value;

      if (!name || !email) return showAuthError("Please enter your full name and email address.");
      if (pw.length < 6) return showAuthError("Password must be at least 6 characters long.");
      if (pw !== confirmPw) return showAuthError("Passwords do not match.");
      if (state.users.some(u => u.email.toLowerCase() === email)) {
        return showAuthError("An account with this email is already registered.");
      }

      let rollNumber = null;
      let department = "";
      let designation = "";
      let facultyId = "";

      if (role === "student") {
        const roll = Number(document.getElementById("regRoll").value);
        const age = Number(document.getElementById("regAge").value);
        const course = document.getElementById("regCourse").value.trim();
        const sem = document.getElementById("regSemester").value;
        if (!Number.isInteger(roll) || roll <= 0) return showAuthError("Please enter a valid Roll Number.");
        if (!Number.isInteger(age) || age <= 0) return showAuthError("Please enter a valid Age.");
        if (!course) return showAuthError("Please enter your Course or Branch.");
        if (!sem) return showAuthError("Please select your Semester.");

        rollNumber = roll;
        department = course;
        designation = "Student";

        const existingStu = state.students.find(s => Number(s.roll) === roll);
        if (!existingStu) {
          state.students.push({
            roll, name, age, course,
            semester: Number(sem),
            marks: null,
            attendance: null,
            email, phone,
            avatar: state.regPhoto || "", // Blank unless user uploaded photo
            updatedAt: new Date().toISOString()
          });
          persistAndBroadcast(KEYS.students, state.students, "student_added", `${name} registered (Roll #${roll})`);
        } else {
          if (!existingStu.email) existingStu.email = email;
          if (phone && !existingStu.phone) existingStu.phone = phone;
          if (state.regPhoto && !existingStu.avatar) existingStu.avatar = state.regPhoto;
          persistAndBroadcast(KEYS.students, state.students, "student_updated", `${name} linked to Roll #${roll}`);
        }
      } else if (role === "teacher") {
        department = document.getElementById("regFacultyDept").value.trim();
        facultyId = document.getElementById("regFacultyId").value.trim();
        designation = document.getElementById("regFacultyTitle").value.trim() || "Faculty";
        if (!department) return showAuthError("Please enter your Department or Subject.");
      } else {
        const inst = document.getElementById("regInstitution").value.trim();
        designation = document.getElementById("regAdminTitle").value.trim();
        if (!inst) return showAuthError("Please enter your Institution / College Name.");
        if (!designation) return showAuthError("Please enter your Designation (e.g. Principal, Admin).");
        department = designation;
        state.settings = { institutionName: inst };
        persistAndBroadcast(KEYS.settings, state.settings, "settings_updated", null);
      }

      const salt = makeSalt();
      const now = new Date().toISOString();
      const newUser = {
        id: "usr_" + Date.now() + "_" + Math.random().toString(36).slice(2, 5),
        name, email, phone, salt,
        passwordHash: hashPassword(pw, salt),
        role,
        department,
        designation,
        facultyId,
        rollNumber,
        avatar: state.regPhoto || "", // Blank unless user uploaded photo
        active: true,
        createdAt: now,
        lastLogin: null,
        loginCount: 0,
        loginHistory: []
      };

      state.users.push(newUser);
      persistAndBroadcast(KEYS.users, state.users, "user_created", `New ${getRoleLabel(role)} registered: ${name}`);

      // Reset register form photo state
      state.regPhoto = "";
      document.getElementById("registerForm").reset();
      fillAvatarSlot(document.getElementById("regPhotoPreview"), "");
      document.getElementById("regPhotoRemoveBtn").classList.add("hidden");
      syncRoleFields("student");

      showAuthError("");
      showAuthInfo("");
      completeSignIn(newUser, true);
    });

    document.getElementById("authThemeBtn").addEventListener("click", toggleTheme);
  }

  /* ===================== NAVIGATION ===================== */
  function getNavItems() {
    const nCount = state.notices.length;
    if (state.currentUser.role === "student") {
      return [
        { section: "Student Space" },
        { id: "portal", label: "My Portal", icon: "home" },
        { id: "leaderboard", label: "Leaderboard", icon: "award" },
        { id: "notices", label: "Announcements", icon: "bell", badge: nCount },
        { section: "Account" },
        { id: "activity", label: "Activity Log", icon: "clock" }
      ];
    }
    const items = [
      { section: "Overview" },
      { id: "dashboard", label: "Dashboard", icon: "dashboard" },
      { id: "students", label: "Students", icon: "cap", badge: state.students.length },
      { id: "analytics", label: "Analytics", icon: "chart" },
      { id: "notices", label: "Announcements", icon: "bell", badge: nCount },
      { section: "Administration" },
      { id: "activity", label: "Activity Log", icon: "clock" }
    ];
    if (isAdmin()) {
      items.splice(items.length - 1, 0, { id: "users", label: "User Accounts", icon: "users", badge: state.users.length });
    }
    return items;
  }

  function renderSidebarUser() {
    if (!state.currentUser) return;
    fillAvatarSlot(document.getElementById("sidebarUserAvatar"), state.currentUser.avatar, state.currentUser.name);
    document.getElementById("sidebarUserName").textContent = state.currentUser.name;
    document.getElementById("sidebarUserRole").textContent = getRoleLabel(state.currentUser.role);
  }

  function renderNav() {
    const nav = document.getElementById("sidebarNav");
    nav.innerHTML = getNavItems().map(item => {
      if (item.section) return `<div class="nav-section-label">${escapeHTML(item.section)}</div>`;
      const active = state.activePage === item.id ? "active" : "";
      const badge = item.badge !== undefined ? `<span class="nav-badge tabular">${item.badge}</span>` : "";
      return `<button type="button" class="nav-item ${active}" data-nav="${item.id}">
        <span class="nav-icon">${ICONS[item.icon] || ""}</span>
        <span>${escapeHTML(item.label)}</span>
        ${badge}
      </button>`;
    }).join("");
    nav.querySelectorAll("[data-nav]").forEach(btn => {
      btn.addEventListener("click", () => { navigateTo(btn.dataset.nav); closeMobileSidebar(); });
    });
  }

  function navigateTo(page) {
    state.activePage = page;
    if (page === "notices") {
      localStorage.setItem(KEYS.seenNotices, String(state.notices.length));
      updateNotifDot();
    }
    renderNav();
    renderCurrentPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateNotifDot() {
    const dot = document.getElementById("notifDot");
    const seen = Number(localStorage.getItem(KEYS.seenNotices) || 0);
    const unread = Math.max(0, state.notices.length - seen);
    if (unread > 0) {
      dot.textContent = unread > 9 ? "9+" : unread;
      dot.classList.remove("hidden");
    } else {
      dot.classList.add("hidden");
    }
  }

  const openMobileSidebar = () => {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarBackdrop").classList.remove("hidden");
  };
  const closeMobileSidebar = () => {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.add("hidden");
  };

  /* ===================== ROUTER ===================== */
  function renderCurrentPage() {
    const meta = {
      dashboard: ["Dashboard", "Live academic metrics & activity overview"],
      students: ["Student Directory", "Manage profiles, marks, attendance & report cards"],
      analytics: ["Analytics & Reports", "Department summaries, GPA stats & backups"],
      notices: ["Announcements", "Real-time notice board for students & faculty"],
      users: ["User Accounts", "Registered logins, roles & login history"],
      activity: ["Activity Log", "Timestamped audit trail across all sessions"],
      portal: ["My Student Portal", "Personal academic record, GPA & attendance"],
      leaderboard: ["Class Leaderboard", "Live rankings of graded students"]
    };
    const [title, sub] = meta[state.activePage] || meta.dashboard;
    document.getElementById("pageTitle").textContent = title;
    document.getElementById("pageSubtitle").textContent = sub;

    const el = document.getElementById("mainContent");
    switch (state.activePage) {
      case "dashboard": renderDashboardPage(el); break;
      case "students": renderStudentsPage(el); break;
      case "analytics": renderAnalyticsPage(el); break;
      case "notices": renderNoticesPage(el); break;
      case "users": isAdmin() ? renderUsersPage(el) : navigateTo("dashboard"); break;
      case "activity": renderActivityPage(el); break;
      case "portal": renderStudentPortalPage(el); break;
      case "leaderboard": renderLeaderboardPage(el); break;
      default: renderDashboardPage(el);
    }
    bindBrokenImgFallback(el);
  }

  /* ===================== SEARCH BOX COMPONENT ===================== */
  function buildSearchBoxHTML(id, clearId, value, placeholder, showKbd = false) {
    return `<div class="search-box">
      <span class="search-icon">${ICONS.search}</span>
      <input type="search" id="${id}" class="search-input" value="${escapeHTML(value)}" placeholder="${escapeHTML(placeholder)}" aria-label="${escapeHTML(placeholder)}" />
      <button type="button" id="${clearId}" class="search-clear ${value ? "" : "hidden"}" aria-label="Clear search">${ICONS.x}</button>
      ${showKbd && !value ? `<kbd class="search-kbd">Ctrl K</kbd>` : ""}
    </div>`;
  }

  /* ===================== CHART BUILDERS ===================== */
  function buildDonutSVG(segments, centerValue, centerLabel, size = 160) {
    const r = 58, C = 2 * Math.PI * r;
    const total = segments.reduce((a, b) => a + b.value, 0);
    if (total === 0) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="${r}" fill="none" stroke="var(--surface-alt)" stroke-width="18"></circle>
        <text x="80" y="76" text-anchor="middle" font-size="20" font-weight="800" fill="var(--text-muted)">—</text>
        <text x="80" y="96" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-muted)">No data</text>
      </svg>`;
    }
    let offset = 0;
    const rings = segments.map(s => {
      const dash = (s.value / total) * C;
      const out = `<circle cx="80" cy="80" r="${r}" fill="none" stroke="${s.color}" stroke-width="18"
        stroke-dasharray="${dash} ${C - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 80 80)"></circle>`;
      offset += dash;
      return out;
    }).join("");
    return `<svg width="${size}" height="${size}" viewBox="0 0 160 160">
      <circle cx="80" cy="80" r="${r}" fill="none" stroke="var(--surface-alt)" stroke-width="18"></circle>
      ${rings}
      <text x="80" y="76" text-anchor="middle" font-size="23" font-weight="800" fill="var(--text)">${escapeHTML(centerValue)}</text>
      <text x="80" y="96" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-muted)">${escapeHTML(centerLabel)}</text>
    </svg>`;
  }

  function buildCourseBarsHTML() {
    const map = {};
    state.students.forEach(s => {
      if (!hasNum(s.marks)) return;
      const k = s.course || "Other";
      if (!map[k]) map[k] = { sum: 0, count: 0 };
      map[k].sum += Number(s.marks);
      map[k].count++;
    });
    const entries = Object.entries(map).map(([course, v]) => ({ course, avg: v.sum / v.count, count: v.count })).sort((a, b) => b.avg - a.avg);
    if (!entries.length) {
      return `<div class="empty-state" style="padding:24px 14px;"><div class="empty-icon-box">${ICONS.chart}</div><h4>No graded courses yet</h4><p>Course averages appear automatically when marks are recorded.</p></div>`;
    }
    const palette = ["#2563eb", "#4f46e5", "#0ea5e9", "#059669", "#f59e0b", "#7c3aed"];
    return `<div class="bar-chart-list">${entries.map((e, i) => `
      <div class="bar-row">
        <div class="bar-meta"><span>${escapeHTML(e.course)} <small style="color:var(--text-muted);font-weight:500;">(${e.count})</small></span><span class="tabular">${e.avg.toFixed(1)}%</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, e.avg)}%;background:${palette[i % palette.length]};"></div></div>
      </div>`).join("")}</div>`;
  }

  function buildGradeColumnsHTML() {
    const grades = [
      { label: "A+", color: "#059669" }, { label: "A", color: "#10b981" },
      { label: "B", color: "#0ea5e9" }, { label: "C", color: "#2563eb" },
      { label: "D", color: "#f59e0b" }, { label: "F", color: "#dc2626" }
    ];
    const counts = grades.map(g => ({ ...g, count: state.students.filter(s => getGrade(s.marks) === g.label).length }));
    const max = Math.max(1, ...counts.map(c => c.count));
    return `<div class="col-chart">${counts.map(c => `
      <div class="col-item">
        <span class="col-count tabular">${c.count}</span>
        <div class="col-bar-wrap"><div class="col-bar" style="height:${(c.count / max) * 100}%;background:${c.color};"></div></div>
        <span class="col-label">${c.label}</span>
      </div>`).join("")}</div>`;
  }

  /* ===================== DASHBOARD PAGE (Admin / Faculty) ===================== */
  function renderDashboardPage(el) {
    const st = computeStats();
    const top3 = [...state.students].filter(s => hasNum(s.marks)).sort((a, b) => Number(b.marks) - Number(a.marks)).slice(0, 3);
    const recent = state.activity.slice(0, 5);
    const latestNotice = state.notices[0];

    el.innerHTML = `
      <section class="hero-banner">
        <img class="hero-bg" src="${ENV_ASSETS.dashboardBanner}" alt="University library interior" />
        <div class="hero-content">
          <div class="hero-kicker">${ICONS.zap} ${escapeHTML(getRoleLabel(state.currentUser.role))} • ${escapeHTML(state.settings.institutionName)}</div>
          <h1>${getGreeting()}, ${escapeHTML(state.currentUser.name.split(" ")[0])}</h1>
          <p>${st.total
            ? `Managing <strong>${st.total}</strong> student record${st.total > 1 ? "s" : ""} across <strong>${getAllCourses().length}</strong> course${getAllCourses().length !== 1 ? "s" : ""}.${st.pending ? ` <strong>${st.pending}</strong> awaiting marks.` : ""}`
            : "No student records added yet. Add students directly or let them register from the login page."}</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-white" id="dashAddStudentBtn">${ICONS.plus} Add Student</button>
            <button type="button" class="btn btn-glass" id="dashPostNoticeBtn">${ICONS.bell} Post Notice</button>
            ${st.total ? `<button type="button" class="btn btn-glass" id="dashExportBtn">${ICONS.download} Export CSV</button>` : ""}
          </div>
        </div>
        <div class="hero-avatar-card">
          ${renderAvatarHTML(state.currentUser.avatar, "avatar-slot-lg", "avatar-slot-hero", state.currentUser.name)}
          <div>
            <strong>${escapeHTML(state.currentUser.name)}</strong>
            <span>${escapeHTML(state.currentUser.designation || state.currentUser.department || getRoleLabel(state.currentUser.role))}</span>
            <span style="opacity:0.78;font-size:11px;">${escapeHTML(state.currentUser.email)}</span>
          </div>
        </div>
      </section>

      <section class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Total Students</span><span class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);">${ICONS.cap}</span></div>
          <div class="kpi-value tabular">${st.total}</div>
          <div class="kpi-foot">${st.pending ? `<span class="badge badge-warning">${st.pending} Pending</span>` : `${st.distinction} Distinction (≥75%)`}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Average Marks</span><span class="kpi-icon" style="background:var(--info-soft);color:var(--info);">${ICONS.chart}</span></div>
          <div class="kpi-value tabular">${st.avgMarks !== null ? st.avgMarks.toFixed(1) + "%" : "—"}</div>
          <div class="kpi-foot">${st.avgMarks !== null ? `Grade <strong>${getGrade(st.avgMarks)}</strong> • Median ${st.medianMarks.toFixed(1)}%` : "No marks recorded yet"}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Pass Rate</span><span class="kpi-icon" style="background:var(--success-soft);color:var(--success);">${ICONS.checkCircle}</span></div>
          <div class="kpi-value tabular">${st.passRate !== null ? st.passRate.toFixed(0) + "%" : "—"}</div>
          <div class="kpi-foot">${st.gradedCount ? `${st.passed} passed • ${st.failed} failed` : "Awaiting graded records"}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><span class="kpi-label">Top Performer</span><span class="kpi-icon" style="background:var(--warning-soft);color:var(--warning);">${ICONS.award}</span></div>
          <div class="kpi-value tabular">${st.topper ? st.topper.marks + "%" : "—"}</div>
          <div class="kpi-foot">${st.topper ? `${escapeHTML(st.topper.name)} (${escapeHTML(st.topper.course)})` : "Add graded students"}</div>
        </div>
      </section>

      <section class="grid-2">
        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <div><h3>Average Marks by Course</h3><p>Calculated strictly from entered marks</p></div>
            <button type="button" class="btn btn-ghost btn-sm" id="dashViewAnalyticsBtn">Full Analytics</button>
          </div>
          ${buildCourseBarsHTML()}
        </div>

        <div class="card" style="margin-bottom:0;">
          <div class="card-header"><div><h3>Pass / Fail Breakdown</h3><p>Overall student standing</p></div></div>
          <div class="chart-box">
            <div class="donut-layout">
              ${buildDonutSVG([
                { value: st.passed, color: "#059669" },
                { value: st.failed, color: "#dc2626" },
                { value: st.pending, color: "#cbd5e1" }
              ], st.passRate !== null ? st.passRate.toFixed(0) + "%" : "—", "Pass Rate", 160)}
              <div class="donut-legend">
                <div class="legend-item"><span class="legend-left"><span class="legend-swatch" style="background:#059669;"></span>Passed (≥40)</span><strong class="tabular">${st.passed}</strong></div>
                <div class="legend-item"><span class="legend-left"><span class="legend-swatch" style="background:#dc2626;"></span>Failed (&lt;40)</span><strong class="tabular">${st.failed}</strong></div>
                <div class="legend-item"><span class="legend-left"><span class="legend-swatch" style="background:#cbd5e1;"></span>Pending</span><strong class="tabular">${st.pending}</strong></div>
                <div class="legend-item"><span class="legend-left"><span class="legend-swatch" style="background:#2563eb;"></span>Avg Attendance</span><strong class="tabular">${st.avgAttendance !== null ? st.avgAttendance.toFixed(0) + "%" : "—"}</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="grid-3">
        <div class="card" style="margin-bottom:0;">
          <div class="card-header"><div><h3>Grade Distribution</h3><p>A+ through F counts</p></div></div>
          ${buildGradeColumnsHTML()}
        </div>

        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <div><h3>Top 3 Performers</h3><p>Highest recorded scores</p></div>
            <button type="button" class="btn btn-ghost btn-sm" id="dashViewStudentsBtn">View All</button>
          </div>
          <div class="list-stack">
            ${top3.length ? top3.map((s, idx) => `
              <div class="leader-item" style="cursor:pointer;" data-open-report="${s.roll}">
                <div class="rank-medal rank-${idx + 1}">${idx + 1}</div>
                ${renderAvatarHTML(s.avatar, "avatar-slot-sm", "", s.name)}
                <div class="leader-info">
                  <strong>${escapeHTML(s.name)}</strong>
                  <small>Roll #${s.roll} • ${escapeHTML(s.course)}</small>
                </div>
                <span class="badge ${getGradeBadgeClass(getGrade(s.marks))} tabular">${s.marks}%</span>
              </div>`).join("") : `<div class="empty-state" style="padding:22px 12px;"><div class="empty-icon-box">${ICONS.award}</div><h4>No rankings yet</h4><p>Scores will rank automatically once added.</p></div>`}
          </div>
        </div>

        <div class="card" style="margin-bottom:0;">
          <div class="card-header">
            <div><h3>Recent Activity</h3><p>Live actions across users</p></div>
            <button type="button" class="btn btn-ghost btn-sm" id="dashViewActivityBtn">All</button>
          </div>
          <div class="list-stack">
            ${recent.length ? recent.map(a => `
              <div class="activity-item">
                <div class="activity-icon">${a.category === "Auth" ? ICONS.lock : a.category === "Notice" ? ICONS.bell : a.category === "Users" ? ICONS.users : ICONS.file}</div>
                <div class="activity-body">
                  <div>${escapeHTML(a.text)}</div>
                  <div class="activity-meta">${escapeHTML(a.actorName)} • ${timeAgo(a.timestamp)}</div>
                </div>
              </div>`).join("") : `<div class="empty-state" style="padding:22px 12px;"><div class="empty-icon-box">${ICONS.clock}</div><h4>No activity yet</h4></div>`}
          </div>
        </div>
      </section>

      ${latestNotice ? `
      <div class="card">
        <div class="card-header" style="margin-bottom:10px;">
          <div><h3>Latest Announcement</h3><p>Audience: ${escapeHTML(latestNotice.audience)}</p></div>
          <button type="button" class="btn btn-ghost btn-sm" id="dashViewNoticesBtn">All (${state.notices.length})</button>
        </div>
        <div class="notice-card cat-${escapeHTML(latestNotice.category)}">
          <div class="notice-head"><h4>${escapeHTML(latestNotice.title)}</h4><span class="badge badge-primary">${escapeHTML(latestNotice.category)}</span></div>
          <p>${escapeHTML(latestNotice.message)}</p>
          <div class="notice-foot"><span>Posted by <strong>${escapeHTML(latestNotice.authorName)}</strong></span><span>${timeAgo(latestNotice.createdAt)}</span></div>
        </div>
      </div>` : ""}
    `;

    document.getElementById("dashAddStudentBtn").addEventListener("click", () => openStudentModal(null));
    document.getElementById("dashPostNoticeBtn").addEventListener("click", () => openNoticeModal());
    const exp = document.getElementById("dashExportBtn");
    if (exp) exp.addEventListener("click", exportCSV);
    document.getElementById("dashViewAnalyticsBtn").addEventListener("click", () => navigateTo("analytics"));
    document.getElementById("dashViewStudentsBtn").addEventListener("click", () => navigateTo("students"));
    document.getElementById("dashViewActivityBtn").addEventListener("click", () => navigateTo("activity"));
    const nb = document.getElementById("dashViewNoticesBtn");
    if (nb) nb.addEventListener("click", () => navigateTo("notices"));
    el.querySelectorAll("[data-open-report]").forEach(item => item.addEventListener("click", () => openReportCardModal(Number(item.dataset.openReport))));
  }

  /* ===================== STUDENTS DIRECTORY PAGE ===================== */
  function getFilteredStudents() {
    const q = state.filters.search.trim().toLowerCase();
    const { course, status, sort } = state.filters;

    let list = state.students.filter(s => {
      const matchQ = !q ||
        s.name.toLowerCase().includes(q) ||
        String(s.roll).includes(q) ||
        (s.course || "").toLowerCase().includes(q) ||
        (s.email || "").toLowerCase().includes(q) ||
        (s.phone || "").toLowerCase().includes(q);
      const matchCourse = course === "All" || (s.course || "").toLowerCase() === course.toLowerCase();
      const hasM = hasNum(s.marks);
      const matchStatus = status === "All" ||
        (status === "Pass" && hasM && Number(s.marks) >= 40) ||
        (status === "Fail" && hasM && Number(s.marks) < 40) ||
        (status === "Distinction" && hasM && Number(s.marks) >= 75) ||
        (status === "Pending" && !hasM);
      return matchQ && matchCourse && matchStatus;
    });

    if (sort === "roll_asc") list.sort((a, b) => a.roll - b.roll);
    else if (sort === "marks_asc") list.sort((a, b) => (hasNum(a.marks) ? Number(a.marks) : 999) - (hasNum(b.marks) ? Number(b.marks) : 999));
    else if (sort === "marks_desc") list.sort((a, b) => (hasNum(b.marks) ? Number(b.marks) : -1) - (hasNum(a.marks) ? Number(a.marks) : -1));
    else if (sort === "att_desc") list.sort((a, b) => (hasNum(b.attendance) ? Number(b.attendance) : -1) - (hasNum(a.attendance) ? Number(a.attendance) : -1));
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  function renderStudentsPage(el) {
    const courses = getAllCourses();
    const editable = canManageStudents();

    el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3>Student Records <span class="badge badge-neutral tabular" id="filteredCountBadge">${state.students.length}</span></h3>
            <p>Search, filter, update marks quickly, and print official report cards</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${state.students.length ? `<button type="button" class="btn btn-ghost btn-sm" id="stuExportBtn">${ICONS.download} Export CSV</button>` : ""}
            ${editable ? `<button type="button" class="btn btn-primary btn-sm" id="stuAddBtn">${ICONS.plus} Add Student</button>` : ""}
          </div>
        </div>

        <div class="toolbar">
          ${buildSearchBoxHTML("stuSearch", "stuSearchClear", state.filters.search, "Search by name, roll number, course, email or phone...")}
          <select id="stuCourseFilter" class="input" aria-label="Filter by course">
            <option value="All">All Courses</option>
            ${courses.map(c => `<option value="${escapeHTML(c)}" ${state.filters.course === c ? "selected" : ""}>${escapeHTML(c)}</option>`).join("")}
          </select>
          <select id="stuStatusFilter" class="input" aria-label="Filter by status">
            <option value="All" ${state.filters.status === "All" ? "selected" : ""}>All Status</option>
            <option value="Distinction" ${state.filters.status === "Distinction" ? "selected" : ""}>Distinction (≥75%)</option>
            <option value="Pass" ${state.filters.status === "Pass" ? "selected" : ""}>Passed (≥40%)</option>
            <option value="Fail" ${state.filters.status === "Fail" ? "selected" : ""}>Failed (&lt;40%)</option>
            <option value="Pending" ${state.filters.status === "Pending" ? "selected" : ""}>Marks Pending</option>
          </select>
          <select id="stuSort" class="input" aria-label="Sort students">
            <option value="default" ${state.filters.sort === "default" ? "selected" : ""}>Sort: Default</option>
            <option value="marks_desc" ${state.filters.sort === "marks_desc" ? "selected" : ""}>Marks: High to Low</option>
            <option value="marks_asc" ${state.filters.sort === "marks_asc" ? "selected" : ""}>Marks: Low to High</option>
            <option value="att_desc" ${state.filters.sort === "att_desc" ? "selected" : ""}>Attendance: High to Low</option>
            <option value="roll_asc" ${state.filters.sort === "roll_asc" ? "selected" : ""}>Roll #: Low to High</option>
            <option value="name" ${state.filters.sort === "name" ? "selected" : ""}>Name: A to Z</option>
          </select>
          <div class="view-toggle" role="group" aria-label="View mode">
            <button type="button" class="${state.viewMode === "table" ? "active" : ""}" data-view="table">${ICONS.list} Table</button>
            <button type="button" class="${state.viewMode === "grid" ? "active" : ""}" data-view="grid">${ICONS.grid} Cards</button>
          </div>
        </div>

        <div id="studentsOutput"></div>
      </div>
    `;

    const sInput = document.getElementById("stuSearch");
    const sClear = document.getElementById("stuSearchClear");
    sInput.addEventListener("input", e => {
      state.filters.search = e.target.value;
      sClear.classList.toggle("hidden", !e.target.value);
      const g = document.getElementById("globalSearchInput");
      if (g && g.value !== e.target.value) g.value = e.target.value;
      renderStudentsResults();
    });
    sClear.addEventListener("click", () => {
      state.filters.search = "";
      sInput.value = "";
      sClear.classList.add("hidden");
      const g = document.getElementById("globalSearchInput");
      if (g) g.value = "";
      renderStudentsResults();
      sInput.focus();
    });

    document.getElementById("stuCourseFilter").addEventListener("change", e => { state.filters.course = e.target.value; renderStudentsResults(); });
    document.getElementById("stuStatusFilter").addEventListener("change", e => { state.filters.status = e.target.value; renderStudentsResults(); });
    document.getElementById("stuSort").addEventListener("change", e => { state.filters.sort = e.target.value; renderStudentsResults(); });
    el.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click", () => {
      state.viewMode = btn.dataset.view;
      el.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b === btn));
      renderStudentsResults();
    }));
    const expBtn = document.getElementById("stuExportBtn");
    if (expBtn) expBtn.addEventListener("click", exportCSV);
    const addBtn = document.getElementById("stuAddBtn");
    if (addBtn) addBtn.addEventListener("click", () => openStudentModal(null));
    renderStudentsResults();
  }

  function renderStudentsResults() {
    const host = document.getElementById("studentsOutput");
    if (!host) return;
    const list = getFilteredStudents();
    const badge = document.getElementById("filteredCountBadge");
    if (badge) badge.textContent = list.length;

    if (!state.students.length) {
      host.innerHTML = `<div class="empty-state">
        <div class="empty-icon-box">${ICONS.cap}</div>
        <h4>No students registered yet</h4>
        <p>Add your first student record manually, or let students register their own accounts from the login page.</p>
        ${canManageStudents() ? `<button type="button" class="btn btn-primary btn-sm" id="emptyAddStuBtn">${ICONS.plus} Add First Student</button>` : ""}
      </div>`;
      const b = document.getElementById("emptyAddStuBtn");
      if (b) b.addEventListener("click", () => openStudentModal(null));
      return;
    }

    if (!list.length) {
      host.innerHTML = `<div class="empty-state">
        <div class="empty-icon-box">${ICONS.search}</div>
        <h4>No matching students found</h4>
        <p>Try a different search term or reset your active filters.</p>
        <button type="button" class="btn btn-ghost btn-sm" id="resetFiltersBtn">Reset Filters</button>
      </div>`;
      document.getElementById("resetFiltersBtn").addEventListener("click", () => {
        state.filters = { search: "", course: "All", status: "All", sort: "default" };
        const g = document.getElementById("globalSearchInput");
        if (g) g.value = "";
        renderStudentsPage(document.getElementById("mainContent"));
      });
      return;
    }

    const editable = canManageStudents();

    if (state.viewMode === "grid") {
      host.innerHTML = `<div class="cards-grid">${list.map(s => {
        const hasM = hasNum(s.marks);
        const hasA = hasNum(s.attendance);
        const grade = getGrade(s.marks);
        const statusText = !hasM ? "Pending" : Number(s.marks) >= 40 ? "Pass" : "Fail";
        const statusColor = !hasM ? "var(--text-muted)" : Number(s.marks) >= 40 ? "var(--success)" : "var(--danger)";
        return `<div class="stu-card">
          <div class="stu-card-head">
            ${renderAvatarHTML(s.avatar, "avatar-slot-md", "", s.name)}
            <div style="min-width:0;flex:1;">
              <h4>${escapeHTML(s.name)}</h4>
              <span>Roll #${s.roll} • ${escapeHTML(s.course || "—")}${s.semester ? " • Sem " + s.semester : ""}</span>
            </div>
            <span class="badge ${getGradeBadgeClass(grade)}">${grade}</span>
          </div>
          <div class="stu-card-stats">
            <div><strong class="tabular" style="color:${getMarksColor(s.marks)}">${hasM ? s.marks + "%" : "—"}</strong><span>Marks</span></div>
            <div><strong class="tabular">${hasA ? s.attendance + "%" : "—"}</strong><span>Attend.</span></div>
            <div><strong style="color:${statusColor}">${statusText}</strong><span>Status</span></div>
          </div>
          <div class="stu-contact">${ICONS.mail} <span>${escapeHTML(s.email || "No email provided")}</span></div>
          <div style="display:flex;gap:6px;margin-top:auto;">
            <button type="button" class="btn btn-soft-primary btn-sm" style="flex:1;" data-report="${s.roll}">${ICONS.file} Report</button>
            ${editable ? `<button type="button" class="btn btn-ghost btn-icon-sm" title="Quick Grade" data-grade="${s.roll}">${ICONS.score}</button>
            <button type="button" class="btn btn-ghost btn-icon-sm" title="Edit Profile" data-edit="${s.roll}">${ICONS.edit}</button>
            <button type="button" class="btn btn-soft-danger btn-icon-sm" title="Delete" data-delete="${s.roll}">${ICONS.trash}</button>` : ""}
          </div>
        </div>`;
      }).join("")}</div>`;
    } else {
      host.innerHTML = `<div class="table-wrap"><table>
        <thead><tr><th>Roll</th><th>Student</th><th>Course</th><th>Marks</th><th>Attendance</th><th>Grade</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>${list.map(s => {
          const hasM = hasNum(s.marks);
          const hasA = hasNum(s.attendance);
          const grade = getGrade(s.marks);
          const badgeCls = !hasM ? "badge-neutral" : Number(s.marks) >= 40 ? "badge-success" : "badge-danger";
          const statusTxt = !hasM ? "Pending" : Number(s.marks) >= 40 ? "Pass" : "Fail";
          return `<tr>
            <td class="tabular"><strong>#${s.roll}</strong></td>
            <td>
              <div class="student-cell">
                ${renderAvatarHTML(s.avatar, "avatar-slot-sm", "", s.name)}
                <div><strong>${escapeHTML(s.name)}</strong><small>${escapeHTML(s.email || (s.age ? "Age " + s.age : "—"))}</small></div>
              </div>
            </td>
            <td><span class="badge badge-neutral">${escapeHTML(s.course || "—")}</span></td>
            <td>${hasM
              ? `<div class="progress-mini"><div class="bar-track"><div class="bar-fill" style="width:${s.marks}%;background:${getMarksColor(s.marks)};"></div></div><span class="tabular">${s.marks}</span></div>`
              : `<span style="color:var(--text-muted);font-size:12.5px;">Pending</span>`}</td>
            <td class="tabular" style="font-weight:600;color:${hasA && Number(s.attendance) < 75 ? "var(--danger)" : "var(--text-secondary)"};">${hasA ? s.attendance + "%" : "—"}</td>
            <td><span class="badge ${getGradeBadgeClass(grade)}">${grade}</span></td>
            <td><span class="badge ${badgeCls}">${statusTxt}</span></td>
            <td><div class="row-actions">
              <button type="button" class="btn btn-soft-primary btn-icon-sm" title="Report Card" data-report="${s.roll}">${ICONS.file}</button>
              ${editable ? `<button type="button" class="btn btn-ghost btn-icon-sm" title="Quick Marks / Attendance" data-grade="${s.roll}">${ICONS.score}</button>
              <button type="button" class="btn btn-ghost btn-icon-sm" title="Edit Student" data-edit="${s.roll}">${ICONS.edit}</button>
              <button type="button" class="btn btn-soft-danger btn-icon-sm" title="Delete Student" data-delete="${s.roll}">${ICONS.trash}</button>` : ""}
            </div></td>
          </tr>`;
        }).join("")}</tbody>
      </table></div>`;
    }

    host.querySelectorAll("[data-report]").forEach(b => b.addEventListener("click", () => openReportCardModal(Number(b.dataset.report))));
    host.querySelectorAll("[data-grade]").forEach(b => b.addEventListener("click", () => openQuickGradeModal(Number(b.dataset.grade))));
    host.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => openStudentModal(Number(b.dataset.edit))));
    host.querySelectorAll("[data-delete]").forEach(b => b.addEventListener("click", () => confirmDeleteStudent(Number(b.dataset.delete))));
    bindBrokenImgFallback(host);
  }

  /* ===================== ANALYTICS PAGE ===================== */
  function renderAnalyticsPage(el) {
    const st = computeStats();
    const byCourse = {};
    state.students.forEach(s => {
      const c = s.course || "Unassigned";
      if (!byCourse[c]) byCourse[c] = [];
      byCourse[c].push(s);
    });
    const courseRows = Object.entries(byCourse).map(([course, arr]) => {
      const graded = arr.filter(s => hasNum(s.marks));
      const withAtt = arr.filter(s => hasNum(s.attendance));
      const avg = graded.length ? graded.reduce((a, b) => a + Number(b.marks), 0) / graded.length : null;
      const att = withAtt.length ? withAtt.reduce((a, b) => a + Number(b.attendance), 0) / withAtt.length : null;
      const passPct = graded.length ? (graded.filter(s => Number(s.marks) >= 40).length / graded.length) * 100 : null;
      const top = graded.length ? [...graded].sort((a, b) => Number(b.marks) - Number(a.marks))[0] : null;
      return { course, count: arr.length, avg, att, passPct, top };
    }).sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1));

    el.innerHTML = `
      <section class="kpi-grid">
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Highest Score</span><span class="kpi-icon" style="background:var(--success-soft);color:var(--success);">${ICONS.award}</span></div><div class="kpi-value tabular">${st.topper ? st.topper.marks + "%" : "—"}</div><div class="kpi-foot">${st.topper ? escapeHTML(st.topper.name) : "No graded records"}</div></div>
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Median Score</span><span class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);">${ICONS.percent}</span></div><div class="kpi-value tabular">${st.medianMarks !== null ? st.medianMarks.toFixed(1) + "%" : "—"}</div><div class="kpi-foot">${st.lowest ? `Lowest: ${st.lowest.marks}%` : "No graded records"}</div></div>
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Avg Attendance</span><span class="kpi-icon" style="background:var(--info-soft);color:var(--info);">${ICONS.calendar}</span></div><div class="kpi-value tabular">${st.avgAttendance !== null ? st.avgAttendance.toFixed(1) + "%" : "—"}</div><div class="kpi-foot">${st.lowAttendance} student${st.lowAttendance === 1 ? "" : "s"} below 75%</div></div>
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Distinction Rate</span><span class="kpi-icon" style="background:var(--purple-soft);color:var(--purple);">${ICONS.checkCircle}</span></div><div class="kpi-value tabular">${st.gradedCount ? ((st.distinction / st.gradedCount) * 100).toFixed(0) + "%" : "—"}</div><div class="kpi-foot">${st.distinction} of ${st.gradedCount} graded</div></div>
      </section>

      <section class="grid-equal">
        <div class="card" style="margin-bottom:0;"><div class="card-header"><div><h3>Course Performance Comparison</h3><p>Average marks per course</p></div></div>${buildCourseBarsHTML()}</div>
        <div class="card" style="margin-bottom:0;"><div class="card-header"><div><h3>Grade Breakdown</h3><p>Students per grade tier</p></div></div>${buildGradeColumnsHTML()}</div>
      </section>

      <div class="card">
        <div class="card-header">
          <div><h3>Department-Wise Summary</h3><p>Live accuracy from entered records</p></div>
          ${state.students.length ? `<button type="button" class="btn btn-primary btn-sm" id="anExportCsvBtn">${ICONS.download} Export CSV</button>` : ""}
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Course</th><th>Students</th><th>Avg Marks</th><th>Avg Attendance</th><th>Pass Rate</th><th>Course Topper</th></tr></thead>
          <tbody>${courseRows.length ? courseRows.map(r => `<tr>
            <td><span class="badge badge-primary">${escapeHTML(r.course)}</span></td>
            <td class="tabular"><strong>${r.count}</strong></td>
            <td class="tabular">${r.avg !== null ? r.avg.toFixed(1) + "%" : "—"}</td>
            <td class="tabular">${r.att !== null ? r.att.toFixed(1) + "%" : "—"}</td>
            <td>${r.passPct !== null
              ? `<div class="progress-mini"><div class="bar-track"><div class="bar-fill" style="width:${r.passPct}%;background:${r.passPct >= 75 ? "#059669" : "#d97706"};"></div></div><span class="tabular">${r.passPct.toFixed(0)}%</span></div>`
              : `<span style="color:var(--text-muted);font-size:12.5px;">Pending</span>`}</td>
            <td>${r.top ? `${escapeHTML(r.top.name)} <strong class="tabular">(${r.top.marks}%)</strong>` : "—"}</td>
          </tr>`).join("") : `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:26px;">No student records added yet</td></tr>`}</tbody>
        </table></div>
      </div>

      <div class="card">
        <div class="card-header"><div><h3>Data Tools &amp; Backup</h3><p>Export records or restore from a JSON backup</p></div></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn btn-ghost" id="btnExportJSON">${ICONS.download} Download JSON Backup</button>
          ${isAdmin() ? `
            <label class="btn btn-ghost" style="cursor:pointer;">${ICONS.upload} Import JSON Backup<input type="file" id="inputImportJSON" accept=".json,application/json" hidden /></label>
            <button type="button" class="btn btn-ghost" id="btnEditInstitution">${ICONS.building} Rename Institution</button>
            <button type="button" class="btn btn-soft-danger" id="btnClearAllStudents">${ICONS.trash} Clear All Students</button>
          ` : ""}
        </div>
      </div>
    `;

    const csvBtn = document.getElementById("anExportCsvBtn");
    if (csvBtn) csvBtn.addEventListener("click", exportCSV);
    document.getElementById("btnExportJSON").addEventListener("click", exportJSON);
    const imp = document.getElementById("inputImportJSON");
    if (imp) imp.addEventListener("change", importJSON);
    const ren = document.getElementById("btnEditInstitution");
    if (ren) ren.addEventListener("click", () => openInstitutionModal());
    const clr = document.getElementById("btnClearAllStudents");
    if (clr) clr.addEventListener("click", () => {
      if (!state.students.length) return toast("No student records to clear.", "info");
      openConfirmModal("Clear All Student Records", `Delete all ${state.students.length} student records? Export a backup first if needed.`, "Clear All", true, () => {
        state.students = [];
        logActivity("Students", "Cleared all student records.");
        persistAndBroadcast(KEYS.students, state.students, "students_cleared", "All student records cleared");
        persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
        renderNav();
        renderCurrentPage();
        toast("All student records cleared.", "info");
      });
    });
  }

  /* ===================== ANNOUNCEMENTS PAGE ===================== */
  function renderNoticesPage(el) {
    const canPost = canManageStudents();
    const visible = state.notices.filter(n => canPost || n.audience === "All" || n.audience === "Students");

    el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div><h3>Notice Board</h3><p>Live announcements synced across open tabs</p></div>
          ${canPost ? `<button type="button" class="btn btn-primary btn-sm" id="newNoticeBtn">${ICONS.plus} Post Announcement</button>` : ""}
        </div>
        <div class="list-stack">
          ${visible.length ? visible.map(n => `
            <div class="notice-card cat-${escapeHTML(n.category)}">
              <div class="notice-head">
                <h4>${escapeHTML(n.title)}</h4>
                <div style="display:flex;gap:6px;align-items:center;">
                  <span class="badge badge-neutral">${escapeHTML(n.audience)}</span>
                  <span class="badge ${n.category === "Urgent" ? "badge-danger" : n.category === "Exam" ? "badge-warning" : n.category === "Event" ? "badge-success" : "badge-primary"}">${escapeHTML(n.category)}</span>
                  ${(isAdmin() || n.authorId === state.currentUser.id) ? `<button type="button" class="btn btn-soft-danger btn-icon-sm" title="Delete" data-del-notice="${escapeHTML(n.id)}">${ICONS.trash}</button>` : ""}
                </div>
              </div>
              <p>${escapeHTML(n.message)}</p>
              <div class="notice-foot">
                <span>Posted by <strong>${escapeHTML(n.authorName)}</strong> (${escapeHTML(getRoleLabel(n.authorRole))})</span>
                <span>${formatDateTime(n.createdAt)} • ${timeAgo(n.createdAt)}</span>
              </div>
            </div>`).join("") : `<div class="empty-state"><div class="empty-icon-box">${ICONS.bell}</div><h4>No announcements posted yet</h4><p>${canPost ? "Post your first real announcement to notify students and faculty." : "Check back later for notices from faculty."}</p></div>`}
        </div>
      </div>
    `;

    const nb = document.getElementById("newNoticeBtn");
    if (nb) nb.addEventListener("click", () => openNoticeModal());
    el.querySelectorAll("[data-del-notice]").forEach(btn => btn.addEventListener("click", () => {
      const id = btn.dataset.delNotice;
      openConfirmModal("Delete Announcement", "Remove this notice from the board?", "Delete", true, () => {
        state.notices = state.notices.filter(x => x.id !== id);
        logActivity("Notice", "Deleted an announcement.");
        persistAndBroadcast(KEYS.notices, state.notices, "notice_deleted", "An announcement was deleted");
        persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
        renderNav();
        renderCurrentPage();
        toast("Announcement deleted.", "info");
      });
    }));
  }

  /* ===================== USER ACCOUNTS PAGE (Admin / Principal) ===================== */
  function renderUsersPage(el) {
    const counts = {
      total: state.users.length,
      admin: state.users.filter(u => u.role === "admin").length,
      teacher: state.users.filter(u => u.role === "teacher").length,
      student: state.users.filter(u => u.role === "student").length
    };
    const q = state.userSearch.trim().toLowerCase();
    const rf = state.userRoleFilter;
    const filtered = state.users.filter(u => {
      const matchQ = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.department || "").toLowerCase().includes(q);
      const matchR = rf === "All" || u.role === rf;
      return matchQ && matchR;
    });

    el.innerHTML = `
      <section class="kpi-grid">
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Total Accounts</span><span class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);">${ICONS.users}</span></div><div class="kpi-value tabular">${counts.total}</div><div class="kpi-foot">Stored login accounts</div></div>
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Admin / Principal</span><span class="kpi-icon" style="background:var(--purple-soft);color:var(--purple);">${ICONS.shield}</span></div><div class="kpi-value tabular">${counts.admin}</div><div class="kpi-foot">Full system access</div></div>
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Faculty</span><span class="kpi-icon" style="background:var(--info-soft);color:var(--info);">${ICONS.book}</span></div><div class="kpi-value tabular">${counts.teacher}</div><div class="kpi-foot">Academic management</div></div>
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Students</span><span class="kpi-icon" style="background:var(--success-soft);color:var(--success);">${ICONS.cap}</span></div><div class="kpi-value tabular">${counts.student}</div><div class="kpi-foot">Personal portal access</div></div>
      </section>

      <div class="card">
        <div class="card-header">
          <div><h3>Registered User Logins</h3><p>View stored login details, login counts, roles &amp; account status</p></div>
          <button type="button" class="btn btn-primary btn-sm" id="addUserBtn">${ICONS.plus} Add User</button>
        </div>
        <div class="toolbar">
          ${buildSearchBoxHTML("userSearchInput", "userSearchClear", state.userSearch, "Search users by name, email, or department...")}
          <select id="userRoleSelect" class="input" style="max-width:200px;">
            <option value="All" ${rf === "All" ? "selected" : ""}>All Roles</option>
            <option value="admin" ${rf === "admin" ? "selected" : ""}>Admin / Principal</option>
            <option value="teacher" ${rf === "teacher" ? "selected" : ""}>Faculty</option>
            <option value="student" ${rf === "student" ? "selected" : ""}>Students</option>
          </select>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>User</th><th>Role</th><th>Dept / Roll</th><th>Logins</th><th>Last Login</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>${filtered.length ? filtered.map(u => {
            const isSelf = u.id === state.currentUser.id;
            return `<tr>
              <td><div class="student-cell">${renderAvatarHTML(u.avatar, "avatar-slot-sm", "", u.name)}<div><strong>${escapeHTML(u.name)} ${isSelf ? `<span class="badge badge-neutral" style="font-size:10px;">You</span>` : ""}</strong><small>${escapeHTML(u.email)}</small></div></div></td>
              <td><select class="input" style="padding:6px 8px;width:auto;font-size:12.5px;" data-role-change="${escapeHTML(u.id)}" ${isSelf ? "disabled" : ""}>
                <option value="admin" ${u.role === "admin" ? "selected" : ""}>Admin / Principal</option>
                <option value="teacher" ${u.role === "teacher" ? "selected" : ""}>Faculty</option>
                <option value="student" ${u.role === "student" ? "selected" : ""}>Student</option>
              </select></td>
              <td>${u.rollNumber ? "Roll #" + u.rollNumber + " • " : ""}${escapeHTML(u.department || "—")}</td>
              <td class="tabular"><strong>${u.loginCount || 0}</strong></td>
              <td style="font-size:12.5px;color:var(--text-muted);">${timeAgo(u.lastLogin)}</td>
              <td><span class="badge ${u.active !== false ? "badge-success" : "badge-danger"}">${u.active !== false ? "Active" : "Disabled"}</span></td>
              <td><div class="row-actions">
                <button type="button" class="btn btn-soft-primary btn-icon-sm" title="View Stored Login Info" data-info-user="${escapeHTML(u.id)}">${ICONS.info}</button>
                ${!isSelf ? `
                  <button type="button" class="btn btn-ghost btn-sm" data-toggle-user="${escapeHTML(u.id)}">${u.active !== false ? "Disable" : "Enable"}</button>
                  <button type="button" class="btn btn-soft-danger btn-icon-sm" title="Delete" data-del-user="${escapeHTML(u.id)}">${ICONS.trash}</button>
                ` : ""}
              </div></td>
            </tr>`;
          }).join("") : `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:24px;">No matching users found</td></tr>`}</tbody>
        </table></div>
      </div>
    `;

    document.getElementById("addUserBtn").addEventListener("click", () => openAddUserModal());
    const uInp = document.getElementById("userSearchInput");
    const uClr = document.getElementById("userSearchClear");
    uInp.addEventListener("input", e => {
      state.userSearch = e.target.value;
      renderUsersPage(el);
      const next = document.getElementById("userSearchInput");
      next.focus(); next.setSelectionRange(next.value.length, next.value.length);
    });
    uClr.addEventListener("click", () => { state.userSearch = ""; renderUsersPage(el); });
    document.getElementById("userRoleSelect").addEventListener("change", e => { state.userRoleFilter = e.target.value; renderUsersPage(el); });

    el.querySelectorAll("[data-info-user]").forEach(btn => btn.addEventListener("click", () => openUserLoginInfoModal(btn.dataset.infoUser)));
    el.querySelectorAll("[data-role-change]").forEach(sel => sel.addEventListener("change", () => {
      const u = state.users.find(x => x.id === sel.dataset.roleChange);
      if (!u) return;
      u.role = sel.value;
      logActivity("Users", `Changed ${u.name}'s role to ${getRoleLabel(u.role)}.`);
      persistAndBroadcast(KEYS.users, state.users, "user_updated", `${u.name}'s role updated`);
      persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
      renderCurrentPage();
      toast(`Role updated for ${u.name}.`, "success");
    }));
    el.querySelectorAll("[data-toggle-user]").forEach(btn => btn.addEventListener("click", () => {
      const u = state.users.find(x => x.id === btn.dataset.toggleUser);
      if (!u) return;
      u.active = u.active === false ? true : false;
      logActivity("Users", `${u.active ? "Enabled" : "Disabled"} ${u.name}'s account.`);
      persistAndBroadcast(KEYS.users, state.users, "user_updated", `${u.name} ${u.active ? "enabled" : "disabled"}`);
      persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
      renderCurrentPage();
      toast(`Account ${u.active ? "enabled" : "disabled"}.`, "info");
    }));
    el.querySelectorAll("[data-del-user]").forEach(btn => btn.addEventListener("click", () => {
      const u = state.users.find(x => x.id === btn.dataset.delUser);
      if (!u) return;
      openConfirmModal("Delete User Account", `Delete login account for ${u.name}?`, "Delete", true, () => {
        state.users = state.users.filter(x => x.id !== u.id);
        logActivity("Users", `Deleted account for ${u.name}.`);
        persistAndBroadcast(KEYS.users, state.users, "user_deleted", `User ${u.name} deleted`);
        persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
        renderNav();
        renderCurrentPage();
        toast("User account deleted.", "info");
      });
    }));
  }

  /* ===================== ACTIVITY LOG PAGE ===================== */
  function renderActivityPage(el) {
    const cats = ["All", "Auth", "Students", "Notice", "Users", "Settings"];
    const list = state.activity.filter(a => state.activityFilter === "All" || a.category === state.activityFilter);

    el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div><h3>Activity Log</h3><p>Timestamped record of logins, updates &amp; notices</p></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <select id="actFilterSelect" class="input" style="padding:7px 10px;width:auto;">
              ${cats.map(c => `<option value="${c}" ${state.activityFilter === c ? "selected" : ""}>${c}</option>`).join("")}
            </select>
            ${isAdmin() ? `<button type="button" class="btn btn-soft-danger btn-sm" id="clearActBtn">${ICONS.trash} Clear Log</button>` : ""}
          </div>
        </div>
        <div class="list-stack">
          ${list.length ? list.map(a => `
            <div class="activity-item">
              ${renderAvatarHTML(a.actorAvatar, "avatar-slot-sm", "", a.actorName)}
              <div class="activity-body">
                <div><strong>${escapeHTML(a.actorName)}</strong> <span class="badge ${getRoleBadgeClass(a.actorRole)}" style="padding:1px 7px;font-size:10.5px;">${escapeHTML(a.category)}</span></div>
                <div style="margin-top:2px;">${escapeHTML(a.text)}</div>
                <div class="activity-meta">${formatDateTime(a.timestamp)} • ${timeAgo(a.timestamp)}</div>
              </div>
            </div>`).join("") : `<div class="empty-state"><div class="empty-icon-box">${ICONS.clock}</div><h4>No activity recorded yet</h4></div>`}
        </div>
      </div>
    `;
    document.getElementById("actFilterSelect").addEventListener("change", e => { state.activityFilter = e.target.value; renderActivityPage(el); });
    const clr = document.getElementById("clearActBtn");
    if (clr) clr.addEventListener("click", () => openConfirmModal("Clear Activity Log", "Delete all recorded activity entries?", "Clear Log", true, () => {
      state.activity = [];
      persistAndBroadcast(KEYS.activity, state.activity, "activity_cleared", null);
      renderCurrentPage();
      toast("Activity log cleared.", "info");
    }));
  }

  /* ===================== STUDENT PORTAL PAGE ===================== */
  function renderStudentPortalPage(el) {
    const my = getLinkedStudent();
    const st = computeStats();
    const ranked = [...state.students].filter(s => hasNum(s.marks)).sort((a, b) => Number(b.marks) - Number(a.marks));
    const myRank = my && hasNum(my.marks) ? ranked.findIndex(s => s.roll === my.roll) + 1 : null;
    const notices = state.notices.filter(n => n.audience === "All" || n.audience === "Students").slice(0, 3);

    if (!my) {
      el.innerHTML = `<div class="card empty-state">
        <div class="empty-icon-box">${ICONS.cap}</div>
        <h4>No student record linked yet</h4>
        <p>Ask your administrator or faculty to add Roll Number <strong>${state.currentUser.rollNumber || "—"}</strong> or email <strong>${escapeHTML(state.currentUser.email)}</strong>.</p>
      </div>`;
      return;
    }

    const hasM = hasNum(my.marks);
    const hasA = hasNum(my.attendance);
    const grade = getGrade(my.marks);
    const gpa = getGradePoint(my.marks);
    const pass = hasM && Number(my.marks) >= 40;
    const peers = state.students.filter(s => hasNum(s.marks) && (s.course || "").toLowerCase() === (my.course || "").toLowerCase());
    const courseAvg = peers.length ? peers.reduce((a, b) => a + Number(b.marks), 0) / peers.length : null;

    el.innerHTML = `
      <section class="hero-banner">
        <img class="hero-bg" src="${ENV_ASSETS.dashboardBanner}" alt="University library" />
        <div class="hero-content">
          <div class="hero-kicker">${ICONS.cap} Roll #${my.roll} • ${escapeHTML(state.settings.institutionName)}</div>
          <h1>${getGreeting()}, ${escapeHTML(my.name.split(" ")[0])}</h1>
          <p>Enrolled in <strong>${escapeHTML(my.course || "—")}</strong>${my.semester ? " (Semester " + my.semester + ")" : ""}. ${hasM ? `Grade: <strong>${grade}</strong> (${gpa}/10 GP) — ${pass ? "Passing" : "Needs Attention"}.` : "Your marks and attendance are currently awaiting entry by faculty."}</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-white" id="portalReportBtn">${ICONS.file} Report Card</button>
            <button type="button" class="btn btn-glass" id="portalEditProfileBtn">${ICONS.settings} Edit Profile &amp; Photo</button>
          </div>
        </div>
        <div class="hero-avatar-card">
          ${renderAvatarHTML(my.avatar || state.currentUser.avatar, "avatar-slot-lg", "avatar-slot-hero", my.name)}
          <div>
            <strong>${escapeHTML(my.name)}</strong>
            <span>${escapeHTML(my.course || "—")}${my.semester ? " • Sem " + my.semester : ""}</span>
            <span style="opacity:0.82;font-size:11px;">${myRank ? `Rank #${myRank} of ${ranked.length}` : "Not ranked yet"}</span>
          </div>
        </div>
      </section>

      <section class="kpi-grid">
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">My Marks</span><span class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);">${ICONS.percent}</span></div><div class="kpi-value tabular" style="color:${getMarksColor(my.marks)}">${hasM ? my.marks + "%" : "Pending"}</div><div class="kpi-foot">${hasM ? `<span class="badge ${pass ? "badge-success" : "badge-danger"}">${pass ? "Passed" : "Failed"}</span>` : "Entered by faculty"}</div></div>
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Grade &amp; GP</span><span class="kpi-icon" style="background:var(--success-soft);color:var(--success);">${ICONS.checkCircle}</span></div><div class="kpi-value">${grade} ${gpa !== null ? `<span style="font-size:15px;color:var(--text-muted);font-weight:700;">(${gpa}/10)</span>` : ""}</div><div class="kpi-foot">Class avg: <strong>${st.avgMarks !== null ? st.avgMarks.toFixed(1) + "%" : "—"}</strong></div></div>
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Class Rank</span><span class="kpi-icon" style="background:var(--warning-soft);color:var(--warning);">${ICONS.award}</span></div><div class="kpi-value tabular">${myRank ? "#" + myRank : "—"}</div><div class="kpi-foot">${ranked.length ? `Out of ${ranked.length} graded` : "Pending grades"}</div></div>
        <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Attendance</span><span class="kpi-icon" style="background:var(--info-soft);color:var(--info);">${ICONS.calendar}</span></div><div class="kpi-value tabular">${hasA ? my.attendance + "%" : "Pending"}</div><div class="kpi-foot">${hasA ? (Number(my.attendance) >= 75 ? "Eligible for exams" : "Below 75% threshold") : "Entered by faculty"}</div></div>
      </section>

      <section class="grid-equal">
        <div class="card" style="margin-bottom:0;">
          <div class="card-header"><div><h3>Performance Comparison</h3><p>Your score vs course &amp; class average</p></div></div>
          ${hasM ? `<div class="bar-chart-list">
            <div class="bar-row"><div class="bar-meta"><span>Your Score</span><span class="tabular">${my.marks}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${my.marks}%;background:${getMarksColor(my.marks)};"></div></div></div>
            ${courseAvg !== null ? `<div class="bar-row"><div class="bar-meta"><span>${escapeHTML(my.course)} Average</span><span class="tabular">${courseAvg.toFixed(1)}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${courseAvg}%;background:#4f46e5;"></div></div></div>` : ""}
            ${st.avgMarks !== null ? `<div class="bar-row"><div class="bar-meta"><span>Overall Class Average</span><span class="tabular">${st.avgMarks.toFixed(1)}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${st.avgMarks}%;background:#0ea5e9;"></div></div></div>` : ""}
          </div>` : `<div class="empty-state" style="padding:24px 12px;"><div class="empty-icon-box">${ICONS.chart}</div><h4>Marks not uploaded yet</h4><p>Once faculty enters your marks, comparisons appear here.</p></div>`}
        </div>

        <div class="card" style="margin-bottom:0;">
          <div class="card-header"><div><h3>Attendance &amp; Contact</h3><p>Minimum 75% required</p></div></div>
          <div class="chart-box"><div class="donut-layout">
            ${buildDonutSVG(hasA ? [
              { value: Number(my.attendance), color: Number(my.attendance) >= 75 ? "#059669" : "#dc2626" },
              { value: Math.max(0, 100 - Number(my.attendance)), color: "#e2e8f0" }
            ] : [], hasA ? my.attendance + "%" : "—", "Present", 156)}
            <div class="donut-legend">
              <div class="legend-item"><span class="legend-left">Email</span><strong style="font-size:12px;">${escapeHTML(my.email || "—")}</strong></div>
              <div class="legend-item"><span class="legend-left">Phone</span><strong class="tabular" style="font-size:12px;">${escapeHTML(my.phone || "—")}</strong></div>
              <div class="legend-item"><span class="legend-left">Age</span><strong class="tabular">${my.age ? my.age + " yrs" : "—"}</strong></div>
              <div class="legend-item"><span class="legend-left">Updated</span><strong style="font-size:12px;">${timeAgo(my.updatedAt)}</strong></div>
            </div>
          </div></div>
        </div>
      </section>

      <div class="card">
        <div class="card-header"><div><h3>Latest Announcements</h3><p>Notices for you</p></div><button type="button" class="btn btn-ghost btn-sm" id="portalAllNoticesBtn">View All</button></div>
        <div class="list-stack">
          ${notices.length ? notices.map(n => `<div class="notice-card cat-${escapeHTML(n.category)}">
            <div class="notice-head"><h4>${escapeHTML(n.title)}</h4><span class="badge badge-primary">${escapeHTML(n.category)}</span></div>
            <p>${escapeHTML(n.message)}</p>
            <div class="notice-foot"><span>${escapeHTML(n.authorName)}</span><span>${timeAgo(n.createdAt)}</span></div>
          </div>`).join("") : `<p style="color:var(--text-muted);margin:0;">No announcements posted yet.</p>`}
        </div>
      </div>
    `;

    document.getElementById("portalReportBtn").addEventListener("click", () => openReportCardModal(my.roll));
    document.getElementById("portalEditProfileBtn").addEventListener("click", () => openProfileModal());
    document.getElementById("portalAllNoticesBtn").addEventListener("click", () => navigateTo("notices"));
  }

  /* ===================== LEADERBOARD PAGE ===================== */
  function renderLeaderboardPage(el) {
    const ranked = [...state.students].filter(s => hasNum(s.marks)).sort((a, b) => Number(b.marks) - Number(a.marks));
    const my = getLinkedStudent();

    el.innerHTML = `<div class="card">
      <div class="card-header">
        <div><h3>Academic Leaderboard</h3><p>Live rankings based strictly on graded records</p></div>
        <span class="badge badge-success tabular">${ranked.length} Ranked</span>
      </div>
      <div class="list-stack">
        ${ranked.length ? ranked.map((s, idx) => {
          const isMe = my && my.roll === s.roll;
          return `<div class="leader-item" style="${isMe ? "border-color:var(--primary);background:var(--primary-soft);" : ""}">
            <div class="rank-medal ${idx < 3 ? "rank-" + (idx + 1) : "rank-n"}">${idx + 1}</div>
            ${renderAvatarHTML(s.avatar, "avatar-slot-sm", "", s.name)}
            <div class="leader-info">
              <strong>${escapeHTML(s.name)} ${isMe ? `<span class="badge badge-primary" style="font-size:10px;">You</span>` : ""}</strong>
              <small>${escapeHTML(s.course || "—")}${s.semester ? " • Sem " + s.semester : ""}${hasNum(s.attendance) ? " • Attendance " + s.attendance + "%" : ""}</small>
            </div>
            <span class="badge ${getGradeBadgeClass(getGrade(s.marks))} tabular">${s.marks}% (${getGrade(s.marks)})</span>
          </div>`;
        }).join("") : `<div class="empty-state"><div class="empty-icon-box">${ICONS.award}</div><h4>No graded students yet</h4><p>Rankings appear automatically once faculty enters marks.</p></div>`}
      </div>
    </div>`;
  }

  /* ===================== MODALS ===================== */
  function openModal(html) {
    const host = document.getElementById("modalHost");
    host.innerHTML = `<div class="modal-overlay" id="activeModalOverlay">${html}</div>`;
    const overlay = document.getElementById("activeModalOverlay");
    overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
    overlay.querySelectorAll("[data-close-modal]").forEach(b => {
      if (!b.innerHTML.trim()) b.innerHTML = ICONS.x;
      b.addEventListener("click", closeModal);
    });
    bindBrokenImgFallback(overlay);
    return overlay;
  }

  const closeModal = () => { document.getElementById("modalHost").innerHTML = ""; };

  function openConfirmModal(title, message, confirmLabel, danger, onConfirm) {
    const overlay = openModal(`<div class="modal modal-sm">
      <div class="modal-head"><h3>${escapeHTML(title)}</h3><button type="button" class="btn btn-ghost btn-icon-sm" data-close-modal>${ICONS.x}</button></div>
      <div class="modal-body"><p style="margin:0;color:var(--text-secondary);font-size:14px;">${escapeHTML(message)}</p></div>
      <div class="modal-foot">
        <button type="button" class="btn btn-ghost" data-close-modal>Cancel</button>
        <button type="button" class="btn ${danger ? "btn-danger" : "btn-primary"}" id="confirmOkBtn">${escapeHTML(confirmLabel)}</button>
      </div>
    </div>`);
    overlay.querySelector("#confirmOkBtn").addEventListener("click", () => { closeModal(); onConfirm(); });
  }

  function openInstitutionModal() {
    const overlay = openModal(`<div class="modal modal-sm">
      <div class="modal-head"><h3>Institution Name</h3><button type="button" class="btn btn-ghost btn-icon-sm" data-close-modal>${ICONS.x}</button></div>
      <form id="instForm">
        <div class="modal-body"><div class="field" style="margin-bottom:0;"><label for="instNameInp">College / School Name *</label><input type="text" id="instNameInp" class="input" value="${escapeHTML(state.settings.institutionName)}" required /></div></div>
        <div class="modal-foot"><button type="button" class="btn btn-ghost" data-close-modal>Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
      </form>
    </div>`);
    overlay.querySelector("#instForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = overlay.querySelector("#instNameInp").value.trim();
      if (!name) return;
      state.settings.institutionName = name;
      logActivity("Settings", `Renamed institution to "${name}".`);
      persistAndBroadcast(KEYS.settings, state.settings, "settings_updated", `Institution renamed to ${name}`);
      persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
      applyBrandName();
      closeModal();
      renderCurrentPage();
      toast("Institution name updated.", "success");
    });
  }

  function openQuickGradeModal(roll) {
    const s = state.students.find(x => x.roll === roll);
    if (!s) return;
    const overlay = openModal(`<div class="modal modal-sm">
      <div class="modal-head"><h3>Update Marks &amp; Attendance</h3><button type="button" class="btn btn-ghost btn-icon-sm" data-close-modal>${ICONS.x}</button></div>
      <form id="quickGradeForm">
        <div class="modal-body">
          <div class="student-cell" style="margin-bottom:16px;">
            ${renderAvatarHTML(s.avatar, "avatar-slot-md", "", s.name)}
            <div><strong>${escapeHTML(s.name)}</strong><small>Roll #${s.roll} • ${escapeHTML(s.course || "—")}</small></div>
          </div>
          <div class="form-grid">
            <div class="field" style="margin-bottom:0;"><label for="qgMarks">Marks (0–100)</label><input type="number" id="qgMarks" class="input" min="0" max="100" step="0.5" placeholder="Pending" value="${hasNum(s.marks) ? s.marks : ""}" /></div>
            <div class="field" style="margin-bottom:0;"><label for="qgAtt">Attendance % (0–100)</label><input type="number" id="qgAtt" class="input" min="0" max="100" placeholder="Pending" value="${hasNum(s.attendance) ? s.attendance : ""}" /></div>
          </div>
          <div id="qgErr" class="auth-error hidden" style="margin-top:12px;margin-bottom:0;"></div>
        </div>
        <div class="modal-foot"><button type="button" class="btn btn-ghost" data-close-modal>Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
      </form>
    </div>`);

    overlay.querySelector("#quickGradeForm").addEventListener("submit", e => {
      e.preventDefault();
      const mr = overlay.querySelector("#qgMarks").value.trim();
      const ar = overlay.querySelector("#qgAtt").value.trim();
      const marks = mr === "" ? null : Number(mr);
      const attendance = ar === "" ? null : Number(ar);
      const err = overlay.querySelector("#qgErr");
      if (marks !== null && (!Number.isFinite(marks) || marks < 0 || marks > 100)) {
        err.textContent = "Marks must be between 0 and 100."; err.classList.remove("hidden"); return;
      }
      if (attendance !== null && (!Number.isFinite(attendance) || attendance < 0 || attendance > 100)) {
        err.textContent = "Attendance must be between 0 and 100."; err.classList.remove("hidden"); return;
      }
      s.marks = marks;
      s.attendance = attendance;
      s.updatedAt = new Date().toISOString();
      logActivity("Students", `Updated marks/attendance for ${s.name} (Roll #${s.roll}).`);
      persistAndBroadcast(KEYS.students, state.students, "student_updated", `${s.name} grades updated`);
      persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
      closeModal();
      renderCurrentPage();
      toast(`Updated ${s.name}!`, "success");
    });
  }

  function openStudentModal(editRoll) {
    const existing = editRoll !== null ? state.students.find(s => s.roll === editRoll) : null;
    let selectedAvatar = existing ? sanitizeAvatar(existing.avatar) : "";

    const overlay = openModal(`<div class="modal">
      <div class="modal-head">
        <h3>${existing ? "Edit Student Record" : "Add Student Details"}</h3>
        <button type="button" class="btn btn-ghost btn-icon-sm" data-close-modal>${ICONS.x}</button>
      </div>
      <form id="studentModalForm">
        <div class="modal-body">
          <div class="field">
            <label>Student Photo <span class="opt-tag">(Blank until uploaded)</span></label>
            <div class="photo-picker-row">
              <div id="stuModalPreview" class="avatar-slot avatar-slot-md"></div>
              <div class="photo-actions">
                <label class="btn btn-ghost btn-sm" style="cursor:pointer;">${ICONS.upload} Upload Photo<input type="file" id="stuModalPhoto" accept="image/*" hidden /></label>
                <button type="button" class="btn btn-soft-danger btn-sm ${selectedAvatar ? "" : "hidden"}" id="stuPhotoRemoveBtn">Remove Photo</button>
              </div>
            </div>
          </div>
          <div class="form-grid">
            <div class="field"><label for="mRoll">Roll Number *</label><input type="number" id="mRoll" class="input" min="1" placeholder="Enter roll number" value="${existing ? existing.roll : ""}" required /></div>
            <div class="field"><label for="mName">Full Name *</label><input type="text" id="mName" class="input" placeholder="Enter student name" value="${existing ? escapeHTML(existing.name) : ""}" required /></div>
            <div class="field"><label for="mAge">Age *</label><input type="number" id="mAge" class="input" min="5" max="100" placeholder="Enter age" value="${existing && existing.age ? existing.age : ""}" required /></div>
            <div class="field"><label for="mCourse">Course *</label><input type="text" id="mCourse" class="input" list="courseSuggestions" placeholder="Enter course" value="${existing ? escapeHTML(existing.course || "") : ""}" required /></div>
            <div class="field"><label for="mMarks">Marks (0–100, optional)</label><input type="number" id="mMarks" class="input" min="0" max="100" step="0.5" placeholder="Leave blank if pending" value="${existing && hasNum(existing.marks) ? existing.marks : ""}" /></div>
            <div class="field"><label for="mAttendance">Attendance % (0–100, optional)</label><input type="number" id="mAttendance" class="input" min="0" max="100" placeholder="Leave blank if pending" value="${existing && hasNum(existing.attendance) ? existing.attendance : ""}" /></div>
            <div class="field"><label for="mSemester">Semester</label>
              <select id="mSemester" class="input">
                <option value="">Not specified</option>
                ${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option value="${n}" ${existing && Number(existing.semester) === n ? "selected" : ""}>Semester ${n}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label for="mPhone">Phone Number</label><input type="tel" id="mPhone" class="input" placeholder="Enter phone number" value="${existing ? escapeHTML(existing.phone || "") : ""}" /></div>
          </div>
          <div class="field" style="margin-bottom:0;"><label for="mEmail">Email Address</label><input type="email" id="mEmail" class="input" placeholder="Enter email address" value="${existing ? escapeHTML(existing.email || "") : ""}" /></div>
          <div id="stuModalError" class="auth-error hidden" style="margin-top:12px;margin-bottom:0;"></div>
        </div>
        <div class="modal-foot">
          <button type="button" class="btn btn-ghost" data-close-modal>Cancel</button>
          <button type="submit" class="btn btn-primary">${existing ? "Save Changes" : "Add Student"}</button>
        </div>
      </form>
    </div>`);

    const prev = overlay.querySelector("#stuModalPreview");
    const rmBtn = overlay.querySelector("#stuPhotoRemoveBtn");
    fillAvatarSlot(prev, selectedAvatar);

    overlay.querySelector("#stuModalPhoto").addEventListener("change", async e => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        selectedAvatar = await readImageAsDataURL(f);
        fillAvatarSlot(prev, selectedAvatar);
        rmBtn.classList.remove("hidden");
      } catch (err) { toast(err.message, "error"); }
    });
    rmBtn.addEventListener("click", () => {
      selectedAvatar = "";
      overlay.querySelector("#stuModalPhoto").value = "";
      fillAvatarSlot(prev, "");
      rmBtn.classList.add("hidden");
    });

    overlay.querySelector("#studentModalForm").addEventListener("submit", e => {
      e.preventDefault();
      const roll = Number(overlay.querySelector("#mRoll").value);
      const name = overlay.querySelector("#mName").value.trim();
      const age = Number(overlay.querySelector("#mAge").value);
      const course = overlay.querySelector("#mCourse").value.trim();
      const mr = overlay.querySelector("#mMarks").value.trim();
      const ar = overlay.querySelector("#mAttendance").value.trim();
      const semRaw = overlay.querySelector("#mSemester").value;
      const phone = overlay.querySelector("#mPhone").value.trim();
      const email = overlay.querySelector("#mEmail").value.trim();
      const errEl = overlay.querySelector("#stuModalError");

      const marks = mr === "" ? null : Number(mr);
      const attendance = ar === "" ? null : Number(ar);

      if (!Number.isInteger(roll) || roll <= 0 || !name || !Number.isInteger(age) || age <= 0 || !course) {
        errEl.textContent = "Please enter valid roll number, name, age, and course."; errEl.classList.remove("hidden"); return;
      }
      if (marks !== null && (!Number.isFinite(marks) || marks < 0 || marks > 100)) {
        errEl.textContent = "Marks must be between 0 and 100."; errEl.classList.remove("hidden"); return;
      }
      if (attendance !== null && (!Number.isFinite(attendance) || attendance < 0 || attendance > 100)) {
        errEl.textContent = "Attendance must be between 0 and 100."; errEl.classList.remove("hidden"); return;
      }
      if (state.students.some(s => s.roll === roll && s.roll !== editRoll)) {
        errEl.textContent = `Roll Number #${roll} already exists.`; errEl.classList.remove("hidden"); return;
      }

      const record = {
        roll, name, age, course,
        semester: semRaw ? Number(semRaw) : null,
        marks, attendance, phone, email,
        avatar: selectedAvatar,
        updatedAt: new Date().toISOString()
      };

      if (existing) {
        const idx = state.students.findIndex(s => s.roll === editRoll);
        if (idx !== -1) state.students[idx] = record;
        logActivity("Students", `Updated ${name} (Roll #${roll}).`);
        persistAndBroadcast(KEYS.students, state.students, "student_updated", `${name} updated`);
        toast(`${name} updated.`, "success");
      } else {
        state.students.push(record);
        logActivity("Students", `Added ${name} (Roll #${roll}, ${course}).`);
        persistAndBroadcast(KEYS.students, state.students, "student_added", `${name} added`);
        toast(`${name} added.`, "success");
      }
      persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
      closeModal();
      renderNav();
      renderCurrentPage();
    });
  }

  function confirmDeleteStudent(roll) {
    const s = state.students.find(x => x.roll === roll);
    if (!s) return;
    openConfirmModal("Delete Student Record", `Permanently delete ${s.name} (Roll #${s.roll})?`, "Delete", true, () => {
      state.students = state.students.filter(x => x.roll !== roll);
      logActivity("Students", `Deleted ${s.name} (Roll #${s.roll}).`);
      persistAndBroadcast(KEYS.students, state.students, "student_deleted", `${s.name} deleted`);
      persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
      renderNav();
      renderCurrentPage();
      toast(`${s.name} deleted.`, "info");
    });
  }

  function openReportCardModal(roll) {
    const s = state.students.find(x => x.roll === roll);
    if (!s) return;
    const st = computeStats();
    const graded = [...state.students].filter(x => hasNum(x.marks)).sort((a, b) => Number(b.marks) - Number(a.marks));
    const hasM = hasNum(s.marks);
    const hasA = hasNum(s.attendance);
    const rank = hasM ? graded.findIndex(x => x.roll === s.roll) + 1 : null;
    const grade = getGrade(s.marks);
    const gpa = getGradePoint(s.marks);

    const overlay = openModal(`<div class="modal modal-lg">
      <div class="modal-head no-print">
        <h3>Academic Report Card</h3>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-primary btn-sm" id="printReportBtn">${ICONS.printer} Print / PDF</button>
          <button type="button" class="btn btn-ghost btn-icon-sm" data-close-modal>${ICONS.x}</button>
        </div>
      </div>
      <div class="modal-body" id="printableReport">
        <div class="report-card">
          <div class="report-inst-bar">
            <strong>${escapeHTML(state.settings.institutionName)}</strong>
            <span>Issued: ${new Date().toLocaleDateString()}</span>
          </div>
          <div class="report-banner">
            <div class="report-student">
              ${renderAvatarHTML(s.avatar, "avatar-slot-xl", "avatar-slot-hero", s.name)}
              <div>
                <h3>${escapeHTML(s.name)}</h3>
                <p>Roll #${s.roll} • ${escapeHTML(s.course || "—")}${s.semester ? " • Semester " + s.semester : ""}</p>
                <p style="font-size:12px;opacity:0.88;">${escapeHTML(s.email || "")}${s.phone ? " • " + escapeHTML(s.phone) : ""}</p>
              </div>
            </div>
            <div class="report-grade-box">
              <strong>${grade}</strong>
              <span>${!hasM ? "Pending" : Number(s.marks) >= 40 ? "Passed" : "Failed"}</span>
            </div>
          </div>
          <div class="report-body">
            <div class="report-meta-grid">
              <div class="report-stat"><span>Marks</span><strong class="tabular" style="color:${getMarksColor(s.marks)}">${hasM ? s.marks + "/100" : "Pending"}</strong></div>
              <div class="report-stat"><span>Grade Point</span><strong class="tabular">${gpa !== null ? gpa + "/10" : "—"}</strong></div>
              <div class="report-stat"><span>Attendance</span><strong class="tabular">${hasA ? s.attendance + "%" : "Pending"}</strong></div>
              <div class="report-stat"><span>Class Rank</span><strong class="tabular">${rank ? `#${rank}/${graded.length}` : "—"}</strong></div>
              <div class="report-stat"><span>Age</span><strong class="tabular">${s.age ? s.age + " yrs" : "—"}</strong></div>
            </div>
            ${hasM ? `<h4 style="margin:0 0 10px;font-size:13.5px;">Score Comparison</h4>
            <div class="bar-chart-list">
              <div class="bar-row"><div class="bar-meta"><span>Student Score</span><span class="tabular">${s.marks}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${s.marks}%;background:${getMarksColor(s.marks)};"></div></div></div>
              ${st.avgMarks !== null ? `<div class="bar-row"><div class="bar-meta"><span>Class Average</span><span class="tabular">${st.avgMarks.toFixed(1)}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${st.avgMarks}%;background:#2563eb;"></div></div></div>` : ""}
            </div>` : ""}
            <div class="report-signatures">
              <div class="sig-line">Faculty / Class Advisor Signature</div>
              <div class="sig-line">Principal / Admin Signature</div>
            </div>
          </div>
        </div>
      </div>
    </div>`);
    overlay.querySelector("#printReportBtn").addEventListener("click", () => window.print());
  }

  function openUserLoginInfoModal(userId) {
    const u = state.users.find(x => x.id === userId);
    if (!u) return;
    const history = Array.isArray(u.loginHistory) ? u.loginHistory : [];

    openModal(`<div class="modal">
      <div class="modal-head"><h3>Stored Login Information</h3><button type="button" class="btn btn-ghost btn-icon-sm" data-close-modal>${ICONS.x}</button></div>
      <div class="modal-body">
        <div class="student-cell" style="margin-bottom:16px;">
          ${renderAvatarHTML(u.avatar, "avatar-slot-lg", "", u.name)}
          <div>
            <strong style="font-size:16px;">${escapeHTML(u.name)}</strong>
            <small>${escapeHTML(u.email)} • <span class="badge ${getRoleBadgeClass(u.role)}">${escapeHTML(getRoleLabel(u.role))}</span></small>
          </div>
        </div>
        <div class="info-kv-grid">
          <div class="info-kv"><span>Account Status</span><strong>${u.active !== false ? "Active" : "Disabled"}</strong></div>
          <div class="info-kv"><span>Total Logins</span><strong class="tabular">${u.loginCount || 0}</strong></div>
          <div class="info-kv"><span>Registered On</span><strong>${formatDateTime(u.createdAt)}</strong></div>
          <div class="info-kv"><span>Last Login</span><strong>${formatDateTime(u.lastLogin)}</strong></div>
          <div class="info-kv"><span>Department / Course</span><strong>${escapeHTML(u.department || "—")}</strong></div>
          <div class="info-kv"><span>Phone</span><strong class="tabular">${escapeHTML(u.phone || "—")}</strong></div>
          ${u.rollNumber ? `<div class="info-kv"><span>Linked Roll Number</span><strong class="tabular">#${u.rollNumber}</strong></div>` : ""}
          ${u.facultyId ? `<div class="info-kv"><span>Faculty ID</span><strong>${escapeHTML(u.facultyId)}</strong></div>` : ""}
        </div>
        <div style="font-size:12.5px;font-weight:700;margin-bottom:8px;">Recent Sign-In History</div>
        <div class="list-stack" style="max-height:180px;overflow-y:auto;">
          ${history.length ? history.map(ts => `<div class="activity-item" style="padding:8px 11px;">
            <div class="activity-icon" style="width:26px;height:26px;">${ICONS.clock}</div>
            <div class="activity-body" style="font-size:12.5px;">${formatDateTime(ts)} <span style="color:var(--text-muted);">(${timeAgo(ts)})</span></div>
          </div>`).join("") : `<p style="font-size:12.5px;color:var(--text-muted);margin:0;">No sign-ins recorded yet.</p>`}
        </div>
        <p style="font-size:11.5px;color:var(--text-muted);margin:12px 0 0;">Password is stored securely using salted SHA-256 hashing and is never displayed in plain text.</p>
      </div>
      <div class="modal-foot"><button type="button" class="btn btn-primary" data-close-modal>Close</button></div>
    </div>`);
  }

  function openNoticeModal() {
    const overlay = openModal(`<div class="modal">
      <div class="modal-head"><h3>Post Announcement</h3><button type="button" class="btn btn-ghost btn-icon-sm" data-close-modal>${ICONS.x}</button></div>
      <form id="noticeForm">
        <div class="modal-body">
          <div class="field"><label for="nTitle">Title *</label><input type="text" id="nTitle" class="input" placeholder="Enter announcement title" required /></div>
          <div class="form-grid">
            <div class="field"><label for="nCategory">Category</label><select id="nCategory" class="input"><option value="General">General</option><option value="Exam">Exam</option><option value="Event">Event</option><option value="Urgent">Urgent</option></select></div>
            <div class="field"><label for="nAudience">Audience</label><select id="nAudience" class="input"><option value="All">Everyone</option><option value="Students">Students Only</option><option value="Faculty">Faculty Only</option></select></div>
          </div>
          <div class="field" style="margin-bottom:0;"><label for="nMessage">Message *</label><textarea id="nMessage" class="input" rows="4" placeholder="Enter full announcement details" required></textarea></div>
        </div>
        <div class="modal-foot"><button type="button" class="btn btn-ghost" data-close-modal>Cancel</button><button type="submit" class="btn btn-primary">Broadcast Notice</button></div>
      </form>
    </div>`);
    overlay.querySelector("#noticeForm").addEventListener("submit", e => {
      e.preventDefault();
      const title = overlay.querySelector("#nTitle").value.trim();
      const category = overlay.querySelector("#nCategory").value;
      const audience = overlay.querySelector("#nAudience").value;
      const message = overlay.querySelector("#nMessage").value.trim();
      if (!title || !message) return;
      state.notices.unshift({
        id: "ntc_" + Date.now(), title, category, audience, message,
        authorName: state.currentUser.name, authorRole: state.currentUser.role,
        authorId: state.currentUser.id, createdAt: new Date().toISOString()
      });
      logActivity("Notice", `Posted announcement: "${title}".`);
      persistAndBroadcast(KEYS.notices, state.notices, "notice_added", `New notice: ${title}`);
      persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
      closeModal();
      renderNav();
      updateNotifDot();
      renderCurrentPage();
      toast("Announcement posted live.", "success");
    });
  }

  function openAddUserModal() {
    const overlay = openModal(`<div class="modal">
      <div class="modal-head"><h3>Create User Account</h3><button type="button" class="btn btn-ghost btn-icon-sm" data-close-modal>${ICONS.x}</button></div>
      <form id="addUserForm">
        <div class="modal-body">
          <div class="form-grid">
            <div class="field"><label for="uName">Full Name *</label><input type="text" id="uName" class="input" placeholder="Enter full name" required /></div>
            <div class="field"><label for="uRole">Role *</label><select id="uRole" class="input"><option value="student">Student</option><option value="teacher">Faculty</option><option value="admin">Admin / Principal</option></select></div>
          </div>
          <div class="field"><label for="uEmail">Email Address *</label><input type="email" id="uEmail" class="input" placeholder="Enter email address" required /></div>
          <div class="form-grid">
            <div class="field"><label for="uPass">Password *</label><input type="password" id="uPass" class="input" minlength="6" placeholder="Min. 6 characters" required /></div>
            <div class="field"><label for="uPhone">Phone</label><input type="tel" id="uPhone" class="input" placeholder="Optional phone" /></div>
          </div>
          <div class="form-grid">
            <div class="field" style="margin-bottom:0;"><label for="uDept">Department / Course</label><input type="text" id="uDept" class="input" placeholder="e.g. CSE" /></div>
            <div class="field" style="margin-bottom:0;"><label for="uRoll">Linked Roll # (Student)</label><input type="number" id="uRoll" class="input" min="1" placeholder="Optional roll number" /></div>
          </div>
          <div id="addUserErr" class="auth-error hidden" style="margin-top:12px;margin-bottom:0;"></div>
        </div>
        <div class="modal-foot"><button type="button" class="btn btn-ghost" data-close-modal>Cancel</button><button type="submit" class="btn btn-primary">Create Account</button></div>
      </form>
    </div>`);
    overlay.querySelector("#addUserForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = overlay.querySelector("#uName").value.trim();
      const role = overlay.querySelector("#uRole").value;
      const email = overlay.querySelector("#uEmail").value.trim().toLowerCase();
      const pass = overlay.querySelector("#uPass").value;
      const phone = overlay.querySelector("#uPhone").value.trim();
      const department = overlay.querySelector("#uDept").value.trim();
      const rollVal = overlay.querySelector("#uRoll").value;
      const err = overlay.querySelector("#addUserErr");
      if (state.users.some(u => u.email.toLowerCase() === email)) {
        err.textContent = "A user with this email already exists."; err.classList.remove("hidden"); return;
      }
      const salt = makeSalt();
      state.users.push({
        id: "usr_" + Date.now(), name, email, phone, salt,
        passwordHash: hashPassword(pass, salt),
        role, department: department || getRoleLabel(role),
        designation: getRoleLabel(role),
        rollNumber: rollVal ? Number(rollVal) : null,
        avatar: "", // Blank until user uploads photo
        active: true, createdAt: new Date().toISOString(),
        lastLogin: null, loginCount: 0, loginHistory: []
      });
      logActivity("Users", `Created ${getRoleLabel(role)} login for ${name}.`);
      persistAndBroadcast(KEYS.users, state.users, "user_created", `New account: ${name}`);
      persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
      closeModal();
      renderNav();
      renderCurrentPage();
      toast(`Created login for ${name}.`, "success");
    });
  }

  function openProfileModal() {
    const u = state.currentUser;
    let selectedAvatar = sanitizeAvatar(u.avatar);

    const overlay = openModal(`<div class="modal">
      <div class="modal-head"><h3>Profile &amp; Password Settings</h3><button type="button" class="btn btn-ghost btn-icon-sm" data-close-modal>${ICONS.x}</button></div>
      <form id="profileForm">
        <div class="modal-body">
          <div class="field">
            <label>Profile Photo <span class="opt-tag">(Upload your photo or leave blank)</span></label>
            <div class="photo-picker-row">
              <div id="profPreview" class="avatar-slot avatar-slot-md"></div>
              <div class="photo-actions">
                <label class="btn btn-ghost btn-sm" style="cursor:pointer;">${ICONS.upload} Upload Photo<input type="file" id="profPhotoInput" accept="image/*" hidden /></label>
                <button type="button" class="btn btn-soft-danger btn-sm ${selectedAvatar ? "" : "hidden"}" id="profPhotoRemoveBtn">Remove Photo</button>
              </div>
            </div>
          </div>
          <div class="form-grid">
            <div class="field"><label for="pName">Display Name</label><input type="text" id="pName" class="input" value="${escapeHTML(u.name)}" required /></div>
            <div class="field"><label for="pPhone">Phone Number</label><input type="tel" id="pPhone" class="input" value="${escapeHTML(u.phone || "")}" placeholder="Optional phone" /></div>
          </div>
          <div class="form-grid">
            <div class="field"><label>Role</label><input type="text" class="input" value="${escapeHTML(getRoleLabel(u.role))}" disabled /></div>
            <div class="field"><label>Email Address</label><input type="email" class="input" value="${escapeHTML(u.email)}" disabled /></div>
          </div>
          <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;" />
          <div style="font-size:13px;font-weight:700;margin-bottom:10px;">Change Password (Optional)</div>
          <div class="form-grid">
            <div class="field" style="margin-bottom:0;"><label for="pOld">Current Password</label><input type="password" id="pOld" class="input" placeholder="Leave blank to keep" /></div>
            <div class="field" style="margin-bottom:0;"><label for="pNew">New Password</label><input type="password" id="pNew" class="input" placeholder="Min. 6 characters" minlength="6" /></div>
          </div>
          <div id="profErr" class="auth-error hidden" style="margin-top:12px;margin-bottom:0;"></div>
        </div>
        <div class="modal-foot"><button type="button" class="btn btn-ghost" data-close-modal>Cancel</button><button type="submit" class="btn btn-primary">Save Profile</button></div>
      </form>
    </div>`);

    const prev = overlay.querySelector("#profPreview");
    const rmBtn = overlay.querySelector("#profPhotoRemoveBtn");
    fillAvatarSlot(prev, selectedAvatar);

    overlay.querySelector("#profPhotoInput").addEventListener("change", async e => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        selectedAvatar = await readImageAsDataURL(f);
        fillAvatarSlot(prev, selectedAvatar);
        rmBtn.classList.remove("hidden");
      } catch (err) { toast(err.message, "error"); }
    });
    rmBtn.addEventListener("click", () => {
      selectedAvatar = "";
      overlay.querySelector("#profPhotoInput").value = "";
      fillAvatarSlot(prev, "");
      rmBtn.classList.add("hidden");
    });

    overlay.querySelector("#profileForm").addEventListener("submit", e => {
      e.preventDefault();
      const newName = overlay.querySelector("#pName").value.trim();
      const newPhone = overlay.querySelector("#pPhone").value.trim();
      const oldPw = overlay.querySelector("#pOld").value;
      const newPw = overlay.querySelector("#pNew").value;
      const err = overlay.querySelector("#profErr");
      const user = state.users.find(x => x.id === state.currentUser.id);
      if (!user || !newName) return;

      if (oldPw || newPw) {
        if (hashPassword(oldPw, user.salt) !== user.passwordHash) {
          err.textContent = "Current password is incorrect."; err.classList.remove("hidden"); return;
        }
        if (newPw.length < 6) {
          err.textContent = "New password must be at least 6 characters."; err.classList.remove("hidden"); return;
        }
        user.salt = makeSalt();
        user.passwordHash = hashPassword(newPw, user.salt);
      }
      user.name = newName;
      user.phone = newPhone;
      user.avatar = selectedAvatar;
      state.currentUser = user;

      const stu = getLinkedStudent();
      if (stu && user.role === "student") {
        stu.avatar = selectedAvatar;
        stu.phone = newPhone || stu.phone;
        persistAndBroadcast(KEYS.students, state.students, "student_updated", null);
      }
      persistAndBroadcast(KEYS.users, state.users, "user_updated", `${newName} updated profile`);
      closeModal();
      renderSidebarUser();
      renderCurrentPage();
      toast("Profile saved.", "success");
    });
  }

  /* ===================== EXPORTS / IMPORTS ===================== */
  function downloadBlob(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }

  function exportCSV() {
    const headers = ["Roll", "Name", "Age", "Course", "Semester", "Marks", "Grade", "GradePoint", "Attendance%", "Status", "Email", "Phone"];
    const q = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = state.students.map(s => [
      s.roll, s.name, s.age ?? "", s.course ?? "", s.semester ?? "",
      hasNum(s.marks) ? s.marks : "", getGrade(s.marks),
      getGradePoint(s.marks) ?? "",
      hasNum(s.attendance) ? s.attendance : "",
      !hasNum(s.marks) ? "Pending" : Number(s.marks) >= 40 ? "Pass" : "Fail",
      s.email || "", s.phone || ""
    ].map(q).join(","));
    downloadBlob([headers.join(","), ...rows].join("\n"), "students-export.csv", "text/csv;charset=utf-8;");
    toast("Exported students-export.csv.", "success");
  }

  function exportJSON() {
    downloadBlob(JSON.stringify({
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      students: state.students,
      notices: state.notices
    }, null, 2), "student-management-backup.json", "application/json");
    toast("Backup downloaded.", "success");
  }

  function importJSON(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const list = Array.isArray(parsed) ? parsed : parsed.students;
        if (!Array.isArray(list)) throw new Error("Invalid format");
        state.students = list.map(s => ({
          roll: Number(s.roll),
          name: String(s.name || ""),
          age: hasNum(s.age) ? Number(s.age) : null,
          course: String(s.course || ""),
          semester: hasNum(s.semester) ? Number(s.semester) : null,
          marks: hasNum(s.marks) ? Math.min(100, Math.max(0, Number(s.marks))) : null,
          attendance: hasNum(s.attendance) ? Math.min(100, Math.max(0, Number(s.attendance))) : null,
          email: String(s.email || ""),
          phone: String(s.phone || ""),
          avatar: sanitizeAvatar(s.avatar),
          updatedAt: new Date().toISOString()
        }));
        if (parsed.settings && parsed.settings.institutionName) {
          state.settings = parsed.settings;
          persistAndBroadcast(KEYS.settings, state.settings, "settings_updated", null);
          applyBrandName();
        }
        logActivity("Students", `Imported ${state.students.length} student records from backup.`);
        persistAndBroadcast(KEYS.students, state.students, "students_imported", `Imported ${state.students.length} records`);
        persistAndBroadcast(KEYS.activity, state.activity, "activity", null);
        renderNav();
        renderCurrentPage();
        toast(`Imported ${state.students.length} records.`, "success");
      } catch { toast("Invalid JSON backup file.", "error"); }
      e.target.value = "";
    };
    reader.readAsText(file);
  }

  /* ===================== INIT ===================== */
  function init() {
    hydrateStaticIcons();
    applyTheme(localStorage.getItem(KEYS.theme) || "light", false);
    loadAllData();
    applyBrandName();
    bindAuthEvents();
    updateClock();
    setInterval(updateClock, 1000);

    document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
    document.getElementById("logoutBtn").addEventListener("click", () => signOut(false));
    const userCard = document.getElementById("sidebarUserCard");
    userCard.addEventListener("click", () => openProfileModal());
    userCard.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProfileModal(); } });
    document.getElementById("openSidebarBtn").addEventListener("click", openMobileSidebar);
    document.getElementById("closeSidebarBtn").addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);
    document.getElementById("notifBellBtn").addEventListener("click", () => navigateTo("notices"));

    // Global topbar search jumps straight into Student Directory search
    document.getElementById("globalSearchInput").addEventListener("input", e => {
      state.filters.search = e.target.value;
      if (state.activePage !== "students") {
        state.activePage = "students";
        renderNav();
        renderCurrentPage();
        const local = document.getElementById("stuSearch");
        if (local) { local.focus(); local.setSelectionRange(local.value.length, local.value.length); }
      } else {
        const local = document.getElementById("stuSearch");
        const clr = document.getElementById("stuSearchClear");
        if (local) local.value = e.target.value;
        if (clr) clr.classList.toggle("hidden", !e.target.value);
        renderStudentsResults();
      }
    });

    window.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && state.currentUser && canManageStudents()) {
        e.preventDefault();
        navigateTo("students");
        setTimeout(() => document.getElementById("stuSearch")?.focus(), 80);
      }
      if (e.key === "Escape") closeModal();
    });

    if (state.currentUser) {
      state.activePage = state.currentUser.role === "student" ? "portal" : "dashboard";
      showAppView();
    } else {
      showAuthView();
    }
  }

  init();
})();
