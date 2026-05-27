import { useState } from "react";

// ─── MOCK DATA ───────────────────────────────────────────────
const currentUser = {
  name: "Valeria Ríos",
  career: "Ingeniería de Sistemas",
  semester: "5to semestre",
  avatar: "VR",
  streak: 12,
  points: 1840,
};

const subjects = [
  { id: 1, name: "Cálculo III", progress: 72, color: "#4f46e5", nextClass: "Hoy 2:00 PM", pending: 2 },
  { id: 2, name: "Programación Web", progress: 88, color: "#0891b2", nextClass: "Mañana 8:00 AM", pending: 1 },
  { id: 3, name: "Bases de Datos", progress: 55, color: "#059669", nextClass: "Mié 10:00 AM", pending: 3 },
  { id: 4, name: "Inglés Técnico", progress: 90, color: "#d97706", nextClass: "Jue 4:00 PM", pending: 0 },
  { id: 5, name: "Álgebra Lineal", progress: 40, color: "#dc2626", nextClass: "Vie 6:00 AM", pending: 4 },
];

const studyGroups = [
  { id: 1, name: "Cálculo Avanzado", subject: "Cálculo III", members: 6, maxMembers: 8, nextSession: "Hoy 6:00 PM", location: "Sala B-204", tags: ["Parciales", "Ejercicios"], joined: true },
  { id: 2, name: "Dev Squad", subject: "Programación Web", members: 4, maxMembers: 6, nextSession: "Mié 3:00 PM", location: "Lab Sistemas", tags: ["React", "Proyectos"], joined: true },
  { id: 3, name: "DB Masters", subject: "Bases de Datos", members: 5, maxMembers: 8, nextSession: "Jue 5:00 PM", location: "Virtual (Meet)", tags: ["SQL", "Consultas"], joined: false },
  { id: 4, name: "English Corner", subject: "Inglés Técnico", members: 7, maxMembers: 10, nextSession: "Vie 4:00 PM", location: "Cafetería", tags: ["Speaking", "Writing"], joined: false },
  { id: 5, name: "Vectores & Matrices", subject: "Álgebra Lineal", members: 3, maxMembers: 6, nextSession: "Lun 7:00 AM", location: "Sala A-101", tags: ["Teoría", "Talleres"], joined: false },
];

const resources = [
  { id: 1, title: "Resumen Integrales por Partes", subject: "Cálculo III", type: "PDF", author: "Carlos M.", downloads: 143, rating: 4.8, date: "Hace 2 días", color: "#4f46e5" },
  { id: 2, title: "Proyecto Final - CRUD React", subject: "Programación Web", type: "ZIP", author: "Valeria R.", downloads: 87, rating: 4.9, date: "Hace 5 días", color: "#0891b2" },
  { id: 3, title: "Guía SQL Joins y Subconsultas", subject: "Bases de Datos", type: "PDF", author: "Andrés T.", downloads: 210, rating: 4.7, date: "Hace 1 semana", color: "#059669" },
  { id: 4, title: "Vocabulary Technical English B2", subject: "Inglés Técnico", type: "DOC", author: "Sofía L.", downloads: 65, rating: 4.5, date: "Hace 3 días", color: "#d97706" },
  { id: 5, title: "Eigenvalues - Ejercicios Resueltos", subject: "Álgebra Lineal", type: "PDF", author: "Miguel P.", downloads: 178, rating: 4.6, date: "Hace 4 días", color: "#dc2626" },
  { id: 6, title: "Diagramas ER - Ejemplos Parcial", subject: "Bases de Datos", type: "PPT", author: "Laura G.", downloads: 134, rating: 4.4, date: "Hace 6 días", color: "#059669" },
];

const agenda = [
  { id: 1, title: "Taller Integrales", subject: "Cálculo III", time: "Hoy 2:00 PM", type: "Clase", done: false, color: "#4f46e5" },
  { id: 2, title: "Entrega Proyecto React", subject: "Programación Web", time: "Hoy 11:59 PM", type: "Entrega", done: false, color: "#0891b2" },
  { id: 3, title: "Sesión grupo Cálculo", subject: "Cálculo III", time: "Hoy 6:00 PM", type: "Grupo", done: false, color: "#4f46e5" },
  { id: 4, title: "Quiz SQL Joins", subject: "Bases de Datos", time: "Mañana 10:00 AM", type: "Quiz", done: false, color: "#059669" },
  { id: 5, title: "Speaking Practice", subject: "Inglés Técnico", time: "Mié 4:00 PM", type: "Clase", done: true, color: "#d97706" },
  { id: 6, title: "Parcial Álgebra Lineal", subject: "Álgebra Lineal", time: "Vie 6:00 AM", type: "Parcial", done: false, color: "#dc2626" },
];

const notifications = [
  { id: 1, text: "Carlos subió un nuevo recurso en Cálculo III", time: "Hace 10 min", read: false },
  { id: 2, text: "Tu grupo Dev Squad tiene sesión mañana a las 3 PM", time: "Hace 1 hora", read: false },
  { id: 3, text: "Recordatorio: Entrega de Programación Web hoy", time: "Hace 3 horas", read: true },
  { id: 4, text: "Miguel te invitó a unirte a Vectores & Matrices", time: "Ayer", read: true },
];

// ─── STYLES ──────────────────────────────────────────────────
const G = {
  bg: "#0f0f1a",
  bgCard: "#16162a",
  bgCard2: "#1e1e36",
  border: "#2a2a4a",
  accent: "#6c63ff",
  accentLight: "#8b85ff",
  text: "#e8e8f5",
  textMuted: "#8888aa",
  textDim: "#55556a",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
  info: "#3b82f6",
};

const css = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: G.bg,
    fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
    color: G.text,
  },
  sidebar: {
    width: 220,
    minWidth: 220,
    background: G.bgCard,
    borderRight: `1px solid ${G.border}`,
    display: "flex",
    flexDirection: "column",
    padding: "24px 0",
    position: "sticky",
    top: 0,
    height: "100vh",
    overflowY: "auto",
  },
  main: {
    flex: 1,
    overflowY: "auto",
    padding: "32px 36px",
    width: "100%",
    maxWidth: "100%",
  },
  card: {
    background: G.bgCard,
    border: `1px solid ${G.border}`,
    borderRadius: 16,
    padding: "20px 24px",
    marginBottom: 16,
  },
  cardSm: {
    background: G.bgCard,
    border: `1px solid ${G.border}`,
    borderRadius: 12,
    padding: "14px 18px",
  },
};

// ─── SHARED COMPONENTS ───────────────────────────────────────
const Avatar = ({ initials, size = 40, color = G.accent }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%",
    background: color + "28", color,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: size * 0.34, fontWeight: 700, flexShrink: 0,
    border: `1.5px solid ${color}50`,
  }}>{initials}</div>
);

const Tag = ({ label, color = G.accent }) => (
  <span style={{
    background: color + "20", color,
    fontSize: 11, fontWeight: 600, padding: "3px 10px",
    borderRadius: 20, letterSpacing: 0.3,
  }}>{label}</span>
);

const ProgressBar = ({ value, color, height = 6 }) => (
  <div style={{ background: G.bgCard2, borderRadius: 99, height, overflow: "hidden" }}>
    <div style={{ width: `${value}%`, background: color, height: "100%", borderRadius: 99, transition: "width 0.4s" }} />
  </div>
);

const StatCard = ({ label, value, icon, color }) => (
  <div style={{ ...css.cardSm, flex: 1, minWidth: 110 }}>
    <div style={{ color, fontSize: 22, marginBottom: 4 }}>{icon}</div>
    <div style={{ fontSize: 24, fontWeight: 800, color: G.text }}>{value}</div>
    <div style={{ fontSize: 12, color: G.textMuted, marginTop: 2 }}>{label}</div>
  </div>
);

const TypeBadge = ({ type }) => {
  const map = { Clase: "#6c63ff", Entrega: "#ef4444", Grupo: "#10b981", Quiz: "#f59e0b", Parcial: "#dc2626" };
  const c = map[type] || G.textMuted;
  return <Tag label={type} color={c} />;
};

const Stars = ({ rating }) => {
  const full = Math.floor(rating);
  return (
    <span style={{ color: "#f59e0b", fontSize: 13 }}>
      {"★".repeat(full)}{"☆".repeat(5 - full)}
      <span style={{ color: G.textMuted, marginLeft: 4 }}>{rating}</span>
    </span>
  );
};

// ─── SIDEBAR ─────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "⬡" },
  { id: "materias", label: "Materias", icon: "📚" },
  { id: "grupos", label: "Grupos", icon: "👥" },
  { id: "recursos", label: "Recursos", icon: "📂" },
  { id: "agenda", label: "Agenda", icon: "📅" },
  { id: "perfil", label: "Mi Perfil", icon: "👤" },
];

const Sidebar = ({ active, onNav, notifCount }) => (
  <nav style={css.sidebar}>
    {/* Logo */}
    <div style={{ padding: "0 20px 28px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: `linear-gradient(135deg, ${G.accent}, #a855f7)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, fontWeight: 800, color: "#fff",
        }}>S</div>
        <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.5, color: G.text }}>
          Study<span style={{ color: G.accentLight }}>Flow</span>
        </span>
      </div>
    </div>

    {/* Nav items */}
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2, padding: "0 12px" }}>
      {NAV.map(item => (
        <button
          key={item.id}
          onClick={() => onNav(item.id)}
          style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "10px 12px", borderRadius: 10, border: "none",
            background: active === item.id ? G.accent + "22" : "transparent",
            color: active === item.id ? G.accentLight : G.textMuted,
            fontSize: 14, fontWeight: active === item.id ? 700 : 500,
            cursor: "pointer", textAlign: "left", width: "100%",
            transition: "all 0.15s",
            borderLeft: active === item.id ? `2px solid ${G.accent}` : "2px solid transparent",
          }}
        >
          <span style={{ fontSize: 16 }}>{item.icon}</span>
          {item.label}
          {item.id === "agenda" && notifCount > 0 && (
            <span style={{
              marginLeft: "auto", background: G.danger, color: "#fff",
              fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 99,
            }}>{notifCount}</span>
          )}
        </button>
      ))}
    </div>

    {/* User mini */}
    <div style={{ padding: "16px 20px 0", borderTop: `1px solid ${G.border}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Avatar initials={currentUser.avatar} size={34} color={G.accent} />
        <div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>{currentUser.name.split(" ")[0]}</div>
          <div style={{ fontSize: 11, color: G.textMuted }}>5to semestre</div>
        </div>
      </div>
    </div>
  </nav>
);

// ─── SCREEN: DASHBOARD ────────────────────────────────────────
const Dashboard = ({ onNav }) => {
  const pendingTotal = agenda.filter(a => !a.done).length;
  const todayItems = agenda.filter(a => a.time.includes("Hoy") && !a.done);
  const unread = notifications.filter(n => !n.read).length;

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <p style={{ color: G.textMuted, fontSize: 14, marginBottom: 4 }}>Buenos días 👋</p>
        <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.8, margin: 0 }}>
          Hola, {currentUser.name.split(" ")[0]}
        </h1>
        <p style={{ color: G.textMuted, fontSize: 14, marginTop: 6 }}>{currentUser.career} · {currentUser.semester}</p>
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <StatCard label="Racha de días" value={`${currentUser.streak}🔥`} icon="📆" color={G.warning} />
        <StatCard label="Puntos XP" value={currentUser.points} icon="⚡" color={G.accent} />
        <StatCard label="Tareas hoy" value={todayItems.length} icon="✅" color={G.success} />
        <StatCard label="Notificaciones" value={unread} icon="🔔" color={G.info} />
      </div>

      {/* Materias progress */}
      <div style={css.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Progreso de materias</h2>
          <button onClick={() => onNav("materias")} style={{ background: "none", border: "none", color: G.accentLight, fontSize: 13, cursor: "pointer", fontWeight: 600 }}>Ver todas →</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {subjects.map(s => (
            <div key={s.id}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</span>
                <span style={{ fontSize: 13, color: G.textMuted }}>{s.progress}%</span>
              </div>
              <ProgressBar value={s.progress} color={s.color} />
            </div>
          ))}
        </div>
      </div>

      {/* Today's agenda + notifications */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div style={{ ...css.card, flex: 1, minWidth: 260, marginBottom: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Para hoy</h2>
            <button onClick={() => onNav("agenda")} style={{ background: "none", border: "none", color: G.accentLight, fontSize: 13, cursor: "pointer", fontWeight: 600 }}>Agenda →</button>
          </div>
          {todayItems.length === 0
            ? <p style={{ color: G.textMuted, fontSize: 13 }}>Sin eventos para hoy 🎉</p>
            : todayItems.map(item => (
              <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{ width: 4, borderRadius: 99, background: item.color, alignSelf: "stretch", minHeight: 36 }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{item.title}</div>
                  <div style={{ fontSize: 12, color: G.textMuted }}>{item.time} · {item.subject}</div>
                </div>
              </div>
            ))
          }
        </div>

        <div style={{ ...css.card, flex: 1, minWidth: 260, marginBottom: 0 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Notificaciones</h2>
          {notifications.slice(0, 3).map(n => (
            <div key={n.id} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
              {!n.read && <div style={{ width: 7, height: 7, borderRadius: 99, background: G.accent, marginTop: 5, flexShrink: 0 }} />}
              {n.read && <div style={{ width: 7, flexShrink: 0 }} />}
              <div>
                <div style={{ fontSize: 13, color: n.read ? G.textMuted : G.text }}>{n.text}</div>
                <div style={{ fontSize: 11, color: G.textDim, marginTop: 2 }}>{n.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── SCREEN: MATERIAS ─────────────────────────────────────────
const Materias = () => {
  const [selected, setSelected] = useState(null);
  const sel = selected !== null ? subjects.find(s => s.id === selected) : null;

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6 }}>Mis Materias</h1>
      <p style={{ color: G.textMuted, fontSize: 14, marginBottom: 24 }}>{subjects.length} materias activas este semestre</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
        {subjects.map(s => (
          <div
            key={s.id}
            onClick={() => setSelected(selected === s.id ? null : s.id)}
            style={{
              background: G.bgCard, border: `1px solid ${selected === s.id ? s.color : G.border}`,
              borderRadius: 16, padding: "20px 22px", cursor: "pointer",
              transition: "all 0.2s", boxShadow: selected === s.id ? `0 0 0 1px ${s.color}` : "none",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: s.color + "22", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 20,
              }}>📖</div>
              {s.pending > 0 && (
                <span style={{
                  background: G.danger + "22", color: G.danger,
                  fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 99,
                  alignSelf: "flex-start",
                }}>{s.pending} pendiente{s.pending > 1 ? "s" : ""}</span>
              )}
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{s.name}</h3>
            <p style={{ color: G.textMuted, fontSize: 12, marginBottom: 12 }}>Próxima: {s.nextClass}</p>
            <ProgressBar value={s.progress} color={s.color} height={8} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
              <span style={{ fontSize: 12, color: G.textMuted }}>Progreso</span>
              <span style={{ fontSize: 12, color: s.color, fontWeight: 700 }}>{s.progress}%</span>
            </div>

            {selected === s.id && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px solid ${G.border}` }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button style={{ flex: 1, padding: "8px 12px", background: s.color + "22", color: s.color, border: "none", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Ver recursos</button>
                  <button style={{ flex: 1, padding: "8px 12px", background: G.bgCard2, color: G.text, border: `1px solid ${G.border}`, borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Grupos</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary */}
      <div style={{ ...css.card, marginTop: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Resumen semestral</h2>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <div><div style={{ fontSize: 22, fontWeight: 800, color: G.success }}>
            {Math.round(subjects.reduce((a, s) => a + s.progress, 0) / subjects.length)}%
          </div><div style={{ fontSize: 12, color: G.textMuted }}>Promedio general</div></div>
          <div><div style={{ fontSize: 22, fontWeight: 800, color: G.warning }}>
            {subjects.reduce((a, s) => a + s.pending, 0)}
          </div><div style={{ fontSize: 12, color: G.textMuted }}>Tareas pendientes</div></div>
          <div><div style={{ fontSize: 22, fontWeight: 800, color: G.accent }}>
            {subjects.filter(s => s.progress >= 70).length}/{subjects.length}
          </div><div style={{ fontSize: 12, color: G.textMuted }}>Materias al día</div></div>
        </div>
      </div>
    </div>
  );
};

// ─── SCREEN: GRUPOS ───────────────────────────────────────────
const Grupos = () => {
  const [groups, setGroups] = useState(studyGroups);
  const [filter, setFilter] = useState("todos");

  const filtered = filter === "mis" ? groups.filter(g => g.joined) : filter === "disponibles" ? groups.filter(g => !g.joined) : groups;

  const toggleJoin = (id) => {
    setGroups(prev => prev.map(g => g.id === id ? { ...g, joined: !g.joined } : g));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, marginBottom: 4 }}>Grupos de Estudio</h1>
          <p style={{ color: G.textMuted, fontSize: 14 }}>{groups.filter(g => g.joined).length} grupos activos</p>
        </div>
        <button style={{
          background: G.accent, color: "#fff", border: "none",
          padding: "10px 18px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer",
        }}>+ Crear grupo</button>
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {[["todos", "Todos"], ["mis", "Mis grupos"], ["disponibles", "Disponibles"]].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            style={{
              padding: "7px 16px", borderRadius: 99, fontSize: 13, fontWeight: 600,
              border: `1px solid ${filter === key ? G.accent : G.border}`,
              background: filter === key ? G.accent + "22" : "transparent",
              color: filter === key ? G.accentLight : G.textMuted,
              cursor: "pointer",
            }}
          >{label}</button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map(g => {
          const pct = Math.round((g.members / g.maxMembers) * 100);
          const subj = subjects.find(s => s.name === g.subject);
          const color = subj?.color || G.accent;
          return (
            <div key={g.id} style={{ ...css.card, marginBottom: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{g.name}</h3>
                    {g.joined && <Tag label="Miembro" color={G.success} />}
                  </div>
                  <p style={{ color, fontSize: 12, fontWeight: 600, marginBottom: 10 }}>{g.subject}</p>
                  <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 12 }}>
                    <span style={{ fontSize: 13, color: G.textMuted }}>📍 {g.location}</span>
                    <span style={{ fontSize: 13, color: G.textMuted }}>🕐 {g.nextSession}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                    {g.tags.map(t => <Tag key={t} label={t} color={color} />)}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <ProgressBar value={pct} color={color} height={5} />
                    <span style={{ fontSize: 12, color: G.textMuted, whiteSpace: "nowrap" }}>{g.members}/{g.maxMembers}</span>
                  </div>
                </div>
                <button
                  onClick={() => toggleJoin(g.id)}
                  style={{
                    padding: "9px 18px", borderRadius: 10, fontSize: 13, fontWeight: 700,
                    border: `1px solid ${g.joined ? G.border : color}`,
                    background: g.joined ? G.bgCard2 : color + "22",
                    color: g.joined ? G.textMuted : color,
                    cursor: "pointer", whiteSpace: "nowrap",
                  }}
                >{g.joined ? "Salir" : "Unirse"}</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── SCREEN: RECURSOS ─────────────────────────────────────────
const Recursos = () => {
  const [search, setSearch] = useState("");
  const [filterSubj, setFilterSubj] = useState("Todos");
  const [filterType, setFilterType] = useState("Todos");

  const subjectList = ["Todos", ...new Set(resources.map(r => r.subject))];
  const typeList = ["Todos", ...new Set(resources.map(r => r.type))];

  const filtered = resources.filter(r => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.author.toLowerCase().includes(search.toLowerCase());
    const matchSubj = filterSubj === "Todos" || r.subject === filterSubj;
    const matchType = filterType === "Todos" || r.type === filterType;
    return matchSearch && matchSubj && matchType;
  });

  const typeIcons = { PDF: "📄", ZIP: "📦", DOC: "📝", PPT: "📊" };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, marginBottom: 4 }}>Recursos</h1>
          <p style={{ color: G.textMuted, fontSize: 14 }}>{resources.length} archivos compartidos por la comunidad</p>
        </div>
        <button style={{
          background: G.accent, color: "#fff", border: "none",
          padding: "10px 18px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer",
        }}>+ Subir recurso</button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Buscar recursos o autores..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          width: "100%", padding: "11px 16px", borderRadius: 10,
          background: G.bgCard, border: `1px solid ${G.border}`,
          color: G.text, fontSize: 14, marginBottom: 14, boxSizing: "border-box",
          outline: "none",
        }}
      />

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {subjectList.map(s => (
          <button key={s} onClick={() => setFilterSubj(s)} style={{
            padding: "6px 14px", borderRadius: 99, fontSize: 12, fontWeight: 600,
            border: `1px solid ${filterSubj === s ? G.accent : G.border}`,
            background: filterSubj === s ? G.accent + "22" : "transparent",
            color: filterSubj === s ? G.accentLight : G.textMuted, cursor: "pointer",
          }}>{s}</button>
        ))}
        <div style={{ width: 1, background: G.border }} />
        {typeList.map(t => (
          <button key={t} onClick={() => setFilterType(t)} style={{
            padding: "6px 14px", borderRadius: 99, fontSize: 12, fontWeight: 600,
            border: `1px solid ${filterType === t ? G.warning : G.border}`,
            background: filterType === t ? G.warning + "22" : "transparent",
            color: filterType === t ? G.warning : G.textMuted, cursor: "pointer",
          }}>{t}</button>
        ))}
      </div>

      {/* Results */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
        {filtered.map(r => (
          <div key={r.id} style={{ ...css.card, marginBottom: 0 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10, background: r.color + "22",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0,
              }}>{typeIcons[r.type] || "📄"}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, lineHeight: 1.3 }}>{r.title}</h3>
                <span style={{ background: r.color + "22", color: r.color, fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 99 }}>{r.type}</span>
              </div>
            </div>
            <p style={{ color: r.color, fontSize: 12, fontWeight: 600, marginBottom: 6 }}>{r.subject}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <Stars rating={r.rating} />
                <div style={{ fontSize: 11, color: G.textMuted, marginTop: 2 }}>por {r.author} · {r.date}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: G.text }}>{r.downloads}</div>
                <div style={{ fontSize: 11, color: G.textMuted }}>descargas</div>
              </div>
            </div>
            <button style={{
              width: "100%", marginTop: 14, padding: "9px", borderRadius: 8,
              background: r.color + "18", border: `1px solid ${r.color}40`,
              color: r.color, fontSize: 13, fontWeight: 700, cursor: "pointer",
            }}>⬇ Descargar</button>
          </div>
        ))}
        {filtered.length === 0 && (
          <p style={{ color: G.textMuted, fontSize: 14, gridColumn: "1/-1", textAlign: "center", padding: "40px 0" }}>
            No se encontraron recursos con esos filtros.
          </p>
        )}
      </div>
    </div>
  );
};

// ─── SCREEN: AGENDA ───────────────────────────────────────────
const Agenda = () => {
  const [items, setItems] = useState(agenda);
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", subject: "", time: "", type: "Clase" });

  const toggleDone = (id) => {
    setItems(prev => prev.map(a => a.id === id ? { ...a, done: !a.done } : a));
  };

  const addTask = () => {
    if (!newTask.title || !newTask.time) return;
    const subj = subjects.find(s => s.name === newTask.subject);
    setItems(prev => [...prev, {
      id: Date.now(), done: false,
      color: subj?.color || G.accent,
      ...newTask,
    }]);
    setNewTask({ title: "", subject: "", time: "", type: "Clase" });
    setShowModal(false);
  };

  const pending = items.filter(a => !a.done);
  const done = items.filter(a => a.done);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, marginBottom: 4 }}>Agenda</h1>
          <p style={{ color: G.textMuted, fontSize: 14 }}>{pending.length} eventos pendientes</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          style={{
            background: G.accent, color: "#fff", border: "none",
            padding: "10px 18px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer",
          }}>+ Agregar evento</button>
      </div>

      {/* Add task modal - inline */}
      {showModal && (
        <div style={{ ...css.card, border: `1px solid ${G.accent}`, marginBottom: 24 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Nuevo evento</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <input
              placeholder="Título del evento"
              value={newTask.title}
              onChange={e => setNewTask({ ...newTask, title: e.target.value })}
              style={{ padding: "10px 14px", borderRadius: 8, background: G.bgCard2, border: `1px solid ${G.border}`, color: G.text, fontSize: 13, outline: "none" }}
            />
            <select
              value={newTask.subject}
              onChange={e => setNewTask({ ...newTask, subject: e.target.value })}
              style={{ padding: "10px 14px", borderRadius: 8, background: G.bgCard2, border: `1px solid ${G.border}`, color: G.text, fontSize: 13, outline: "none" }}
            >
              <option value="">Seleccionar materia</option>
              {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
            <input
              placeholder="Fecha y hora (ej: Hoy 3:00 PM)"
              value={newTask.time}
              onChange={e => setNewTask({ ...newTask, time: e.target.value })}
              style={{ padding: "10px 14px", borderRadius: 8, background: G.bgCard2, border: `1px solid ${G.border}`, color: G.text, fontSize: 13, outline: "none" }}
            />
            <select
              value={newTask.type}
              onChange={e => setNewTask({ ...newTask, type: e.target.value })}
              style={{ padding: "10px 14px", borderRadius: 8, background: G.bgCard2, border: `1px solid ${G.border}`, color: G.text, fontSize: 13, outline: "none" }}
            >
              {["Clase", "Entrega", "Grupo", "Quiz", "Parcial"].map(t => <option key={t}>{t}</option>)}
            </select>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={addTask} style={{ flex: 1, padding: "10px", background: G.accent, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Guardar</button>
              <button onClick={() => setShowModal(false)} style={{ flex: 1, padding: "10px", background: G.bgCard2, color: G.textMuted, border: `1px solid ${G.border}`, borderRadius: 8, fontSize: 13, cursor: "pointer" }}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {/* Pending */}
      <h2 style={{ fontSize: 14, fontWeight: 700, color: G.textMuted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Pendientes</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
        {pending.map(item => (
          <div key={item.id} style={{
            display: "flex", alignItems: "center", gap: 14,
            background: G.bgCard, border: `1px solid ${G.border}`, borderRadius: 12,
            padding: "14px 18px",
          }}>
            <button
              onClick={() => toggleDone(item.id)}
              style={{
                width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                border: `2px solid ${item.color}`, background: "transparent", cursor: "pointer",
              }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 3 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: G.textMuted }}>{item.subject}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: G.text, marginBottom: 4 }}>{item.time}</div>
              <TypeBadge type={item.type} />
            </div>
          </div>
        ))}
      </div>

      {/* Done */}
      {done.length > 0 && (
        <>
          <h2 style={{ fontSize: 14, fontWeight: 700, color: G.textMuted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Completadas</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, opacity: 0.5 }}>
            {done.map(item => (
              <div key={item.id} style={{
                display: "flex", alignItems: "center", gap: 14,
                background: G.bgCard, border: `1px solid ${G.border}`, borderRadius: 12,
                padding: "14px 18px",
              }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                  background: G.success, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, color: "#fff", fontWeight: 700, cursor: "pointer",
                }} onClick={() => toggleDone(item.id)}>✓</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, textDecoration: "line-through", color: G.textMuted }}>{item.title}</div>
                  <div style={{ fontSize: 12, color: G.textDim }}>{item.subject}</div>
                </div>
                <span style={{ fontSize: 12, color: G.textDim }}>{item.time}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// ─── SCREEN: PERFIL ───────────────────────────────────────────
const Perfil = () => {
  const avgProgress = Math.round(subjects.reduce((a, s) => a + s.progress, 0) / subjects.length);
  const joinedGroups = studyGroups.filter(g => g.joined);

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, marginBottom: 24 }}>Mi Perfil</h1>

      {/* Profile hero */}
      <div style={{
        ...css.card,
        background: `linear-gradient(135deg, ${G.accent}22, ${G.bgCard})`,
        border: `1px solid ${G.accent}40`,
        display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap",
      }}>
        <Avatar initials={currentUser.avatar} size={72} color={G.accent} />
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{currentUser.name}</h2>
          <p style={{ color: G.textMuted, fontSize: 14, marginBottom: 10 }}>{currentUser.career} · {currentUser.semester}</p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <span style={{ background: G.accent + "22", color: G.accentLight, fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 99 }}>⚡ {currentUser.points} XP</span>
            <span style={{ background: G.warning + "22", color: G.warning, fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 99 }}>🔥 {currentUser.streak} días seguidos</span>
          </div>
        </div>
        <button style={{
          padding: "9px 18px", background: "transparent", border: `1px solid ${G.border}`,
          color: G.textMuted, borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer",
        }}>✏ Editar</button>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 24 }}>
        {[
          { label: "Progreso promedio", value: `${avgProgress}%`, color: G.accent, icon: "📈" },
          { label: "Materias activas", value: subjects.length, color: G.info, icon: "📚" },
          { label: "Grupos unidos", value: joinedGroups.length, color: G.success, icon: "👥" },
          { label: "Recursos subidos", value: resources.filter(r => r.author.includes("Valeria")).length, color: G.warning, icon: "📂" },
        ].map((s, i) => (
          <div key={i} style={{ ...css.cardSm, flex: 1, minWidth: 120 }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>{s.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: G.textMuted, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Two-column detail */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div style={{ ...css.card, flex: 1, minWidth: 250, marginBottom: 0 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Mis Materias</h2>
          {subjects.map(s => (
            <div key={s.id} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 13 }}>{s.name}</span>
                <span style={{ fontSize: 13, color: s.color, fontWeight: 700 }}>{s.progress}%</span>
              </div>
              <ProgressBar value={s.progress} color={s.color} />
            </div>
          ))}
        </div>
        <div style={{ ...css.card, flex: 1, minWidth: 250, marginBottom: 0 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Mis Grupos</h2>
          {joinedGroups.map(g => {
            const subj = subjects.find(s => s.name === g.subject);
            const color = subj?.color || G.accent;
            return (
              <div key={g.id} style={{ display: "flex", gap: 12, marginBottom: 14, alignItems: "center" }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>👥</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{g.name}</div>
                  <div style={{ fontSize: 12, color: G.textMuted }}>{g.members} miembros · {g.nextSession}</div>
                </div>
              </div>
            );
          })}
          <div style={{ paddingTop: 16, borderTop: `1px solid ${G.border}` }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>Logros</h3>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["🎯 Constante", "🔥 Racha 10+", "📚 Lector", "⭐ Top Recurso"].map(a => (
                <span key={a} style={{ background: G.bgCard2, border: `1px solid ${G.border}`, padding: "5px 10px", borderRadius: 99, fontSize: 12 }}>{a}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── APP ROOT ─────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("dashboard");
  const pendingAgenda = agenda.filter(a => !a.done && a.time.includes("Hoy")).length;

  const screens = { dashboard: Dashboard, materias: Materias, grupos: Grupos, recursos: Recursos, agenda: Agenda, perfil: Perfil };
  const Screen = screens[screen];

  return (
    <div style={css.app}>
      <Sidebar active={screen} onNav={setScreen} notifCount={pendingAgenda} />
      <main style={css.main}>
        <Screen onNav={setScreen} />
      </main>
    </div>
  );
}