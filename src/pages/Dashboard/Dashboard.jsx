import React, { useEffect, useState, useCallback } from "react";
import { getRecordsGet } from "../../services/api.service";

// ── responsive hook ─────────────────────────────────────────────────────────
const useWindowWidth = () => {
    const [width, setWidth] = useState(() =>
        typeof window !== "undefined" ? window.innerWidth : 1200
    );
    useEffect(() => {
        const handler = () => setWidth(window.innerWidth);
        window.addEventListener("resize", handler);
        return () => window.removeEventListener("resize", handler);
    }, []);
    return width;
};

// ── colour palette ──────────────────────────────────────────────────────────
const STATUS = {
    booked:    { bg: "#22c55e", light: "#dcfce7", text: "#16a34a", label: "Booked" },
    near:      { bg: "#f97316", light: "#fff7ed", text: "#c2410c", label: "Expiring" },
    last:      { bg: "#ef4444", light: "#fef2f2", text: "#b91c1c", label: "Ends Today" },
    expired:   { bg: "#94a3b8", light: "#f1f5f9", text: "#475569", label: "Expired" },
    available: { bg: "#e2e8f0", light: "#f8fafc", text: "#64748b", label: "Available" },
};

const getStatus = (s) => STATUS[s] ?? STATUS.available;

// Derives a status string from end_date when the search API doesn't return one.
const deriveStatus = (endDate) => {
    if (!endDate) return "available";
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const end   = new Date(endDate); end.setHours(0, 0, 0, 0);
    const diff  = Math.round((end - today) / 86_400_000);
    if (diff < 0)  return "expired";
    if (diff === 0) return "last";
    if (diff <= 3)  return "near";
    return "booked";
};

const CARD_ACCENT = [
    { grad: "linear-gradient(135deg,#6366f1,#8b5cf6)", icon: "🪑" },
    { grad: "linear-gradient(135deg,#22c55e,#16a34a)", icon: "✅" },
    { grad: "linear-gradient(135deg,#3b82f6,#2563eb)", icon: "🔓" },
    { grad: "linear-gradient(135deg,#f97316,#ea580c)", icon: "⏳" },
    { grad: "linear-gradient(135deg,#ef4444,#dc2626)", icon: "🔔" },
];

// ───────────────────────────────────────────────────────────────────────────

const Dashboard = () => {
    const width = useWindowWidth();
    const isMobile = width < 640;
    const isTablet = width < 960;

    const [currentFloor, setCurrentFloor] = useState(null);
    const [floors, setFloors]             = useState([]);
    const [seats, setSeats]               = useState([]);
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [searchQuery, setSearchQuery]   = useState("");
    const [summary, setSummary]           = useState({ total: 0, booked: 0, available: 0, near: 0, last: 0 });
    const [loading, setLoading]           = useState(true);
    const [seatsLoading, setSeatsLoading] = useState(false);
    const [error, setError]               = useState(null);

    const tenantId = localStorage.getItem("tenantId");
    const branchId = localStorage.getItem("branchId");

    useEffect(() => { fetchSummary(); }, []);
    useEffect(() => { if (currentFloor !== null) fetchSeats(currentFloor); }, [currentFloor]);
    useEffect(() => {
        if (!searchQuery) return;
        const t = setTimeout(() => fetchSearch(searchQuery), 500);
        return () => clearTimeout(t);
    }, [searchQuery]);

    // ── API ─────────────────────────────────────────────────────────────────
    const fetchSummary = async () => {
        try {
            setLoading(true); setError(null);
            const res = await getRecordsGet({}, `/dashboard/summary/${tenantId}/${branchId}`);
            if (res.success) {
                const d = res.data;
                setSummary({ total: d.total_seats, booked: d.booked_seats, available: d.available_seats, near: d.expiring_soon, last: d.ends_today });
                if (d.floors?.length) { setFloors(d.floors); setCurrentFloor(d.floors[0].floor_id); }
            } else { setError(res.message || "Failed to load summary"); }
        } catch { setError("Failed to load dashboard data."); }
        finally  { setLoading(false); }
    };

    const fetchSeats = async (floorId) => {
        try {
            setSeatsLoading(true); setError(null); setSelectedSeat(null);
            const res = await getRecordsGet({}, `/dashboard/seats/${tenantId}/${floorId}`);
            if (res.success) setSeats(res.data.seats || []);
            else setError(res.message || "Failed to load seats");
        } catch { setError("Failed to load seats."); }
        finally  { setSeatsLoading(false); }
    };

    const fetchSearch = async (query) => {
        try {
            setSeatsLoading(true); setError(null);
            const res = await getRecordsGet({ q: query }, `/dashboard/search/${tenantId}`);
            if (res.success) {
                setSeats(res.data.map((item) => ({
                    id: item.seat_id, seat_number: item.seat_number, seat_type: item.seat_type || "General",
                    status: item.status || deriveStatus(item.end_date),
                    student: { full_name: item.student_name, student_code: item.student_code, mobile_number: item.mobile_number },
                    subscription: { end_date: item.end_date, plan_name: item.plan_name, slot_type: item.slot_type },
                    _floorName: item.floor_name,
                })));
            } else setError(res.message || "Search failed");
        } catch { setError("Search failed."); }
        finally  { setSeatsLoading(false); }
    };

    // ── handlers ────────────────────────────────────────────────────────────
    const handleFloorClick = (id) => { setSearchQuery(""); setCurrentFloor(id); };
    const handleSearchChange = (e) => {
        const val = e.target.value;
        setSearchQuery(val);
        if (!val && currentFloor !== null) fetchSeats(currentFloor);
    };
    const clearSearch = () => { setSearchQuery(""); if (currentFloor) fetchSeats(currentFloor); };

    // ── seat grid ───────────────────────────────────────────────────────────
    const renderSeats = () => {
        if (seatsLoading) return (
            <div style={S.centeredPad}>
                <div className="spinner-border text-primary" role="status" />
                <p style={S.spinText}>Loading seats…</p>
            </div>
        );

        if (!seats?.length) return (
            <div style={{ ...S.centeredPad, gridColumn: "1/-1" }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>🪑</div>
                <p style={{ margin: 0, color: "#94a3b8", fontSize: 14 }}>
                    {searchQuery ? `No results for "${searchQuery}"` : "No seats on this floor"}
                </p>
            </div>
        );

        return seats.map((seat) => {
            const st       = getStatus(seat.status);
            const selected = selectedSeat?.id === seat.id;
            const tip      = seat.student
                ? `${seat.student.full_name} • ${seat.subscription?.slot_type || "—"} • Ends: ${seat.subscription?.end_date ? new Date(seat.subscription.end_date).toLocaleDateString() : "—"}`
                : "Available";

            return (
                <div
                    key={seat.id}
                    title={tip}
                    onClick={() => setSelectedSeat(seat)}
                    style={{
                        borderRadius: 10,
                        padding: isMobile ? "8px 2px 6px" : "10px 4px 8px",
                        textAlign: "center",
                        cursor: "pointer",
                        transition: "all .15s",
                        userSelect: "none",
                        background: selected ? st.bg : st.light,
                        color:      selected ? "#fff" : st.text,
                        border:     selected ? `2px solid ${st.bg}` : `2px solid ${st.bg}22`,
                        boxShadow:  selected ? `0 0 0 3px ${st.bg}55` : "none",
                        transform:  selected ? "scale(1.06)" : "scale(1)",
                    }}
                >
                    <div style={{ fontSize: isMobile ? 12 : 14, fontWeight: 800, lineHeight: 1 }}>{seat.seat_number}</div>
                    <div style={{ fontSize: isMobile ? 8 : 9, fontWeight: 700, marginTop: 3, letterSpacing: 0.3, textTransform: "uppercase" }}>{st.label}</div>
                    {searchQuery && seat._floorName && (
                        <div style={{ fontSize: 8, marginTop: 2, opacity: 0.8 }}>{seat._floorName}</div>
                    )}
                </div>
            );
        });
    };

    // ── detail panel ────────────────────────────────────────────────────────
    const renderDetail = () => {
        if (!selectedSeat) return (
            <div style={S.detailEmpty}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>👆</div>
                <p style={{ margin: "0 0 6px", fontWeight: 600, color: "#1e293b", fontSize: 15 }}>Click any seat</p>
                <p style={{ margin: 0, fontSize: 12, color: "#94a3b8" }}>Hover over seats for a quick preview</p>
            </div>
        );

        const s  = selectedSeat;
        const st = getStatus(s.status);

        return (
            <div>
                <div style={{ padding: "20px 20px 16px", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", background: `linear-gradient(135deg,${st.bg},${st.bg}cc)` }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18, color: "#fff", flexShrink: 0 }}>
                        {s.seat_number}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {s.student?.full_name || "Available Seat"}
                        </div>
                        <div style={{ color: "rgba(255,255,255,.75)", fontSize: 12, marginTop: 2 }}>
                            {s.student?.student_code || st.label}
                        </div>
                    </div>
                    <span style={{ padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: "rgba(255,255,255,0.25)", color: "#fff", whiteSpace: "nowrap" }}>
                        {st.label}
                    </span>
                </div>

                <InfoSection title="Seat Info" icon="🪑">
                    <InfoRow label="Number" value={s.seat_number} />
                    <InfoRow label="Type"   value={s.seat_type || "General"} />
                    {s._floorName && <InfoRow label="Floor" value={s._floorName} />}
                </InfoSection>

                {s.student && (
                    <InfoSection title="Student" icon="👤">
                        <InfoRow label="Name"   value={s.student.full_name} />
                        <InfoRow label="Code"   value={s.student.student_code} />
                        <InfoRow label="Mobile" value={s.student.mobile_number} />
                        {s.student.email_id && <InfoRow label="Email" value={s.student.email_id} />}
                    </InfoSection>
                )}

                {s.subscription && (
                    <InfoSection title="Subscription" icon="📋" last>
                        <InfoRow label="Plan"  value={s.subscription.plan_name} />
                        <InfoRow label="Slot"  value={s.subscription.slot_type} />
                        {s.subscription.slot_time  && <InfoRow label="Time"  value={s.subscription.slot_time} />}
                        {s.subscription.start_date && <InfoRow label="Start" value={new Date(s.subscription.start_date).toLocaleDateString()} />}
                        {s.subscription.end_date   && <InfoRow label="End"   value={new Date(s.subscription.end_date).toLocaleDateString()} />}
                        {s.subscription.days_remaining != null && (
                            <InfoRow
                                label="Remaining"
                                value={s.subscription.days_remaining > 0 ? `${s.subscription.days_remaining} days` : s.subscription.days_remaining === 0 ? "Ends Today" : "Expired"}
                                highlight={s.subscription.days_remaining <= 3}
                            />
                        )}
                        {s.subscription.amount_paid && <InfoRow label="Amount" value={`₹${s.subscription.amount_paid}`} />}
                    </InfoSection>
                )}

                {!s.student && (
                    <div style={{ margin: "12px 20px 20px", padding: "12px 16px", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, color: "#16a34a", fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ background: "#22c55e", color: "#fff", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0 }}>✓</span>
                        This seat is currently <strong>available</strong>
                    </div>
                )}
            </div>
        );
    };

    // ── full-page loader ─────────────────────────────────────────────────────
    if (loading) return (
        <div style={S.pageLoader}>
            <div style={S.loaderCard}>
                <div className="spinner-border text-primary mb-3" role="status" />
                <p style={{ color: "#64748b", margin: 0 }}>Loading dashboard…</p>
            </div>
        </div>
    );

    const summaryItems = [
        { label: "Total Seats",   value: summary.total     },
        { label: "Booked",        value: summary.booked    },
        { label: "Available",     value: summary.available },
        { label: "Expiring Soon", value: summary.near      },
        { label: "Ends Today",    value: summary.last      },
    ];

    // ── responsive derived styles ────────────────────────────────────────────
    const containerPad  = isMobile ? "16px 12px" : "24px 20px";
    const summaryColumns = isMobile
        ? "repeat(2,1fr)"
        : isTablet
            ? "repeat(3,1fr)"
            : "repeat(5,1fr)";
    const mainColumns    = isTablet ? "1fr" : "1fr 320px";
    const seatMinCell    = isMobile ? "56px" : "68px";

    return (
        <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "'Inter',sans-serif" }}>
            <div style={{ maxWidth: 1400, margin: "0 auto", padding: containerPad }}>

                {/* ── page header ── */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", marginBottom: 20, gap: 12, flexWrap: "wrap" }}>
                    <div>
                        <h4 style={{ margin: 0, fontSize: isMobile ? 18 : 22, fontWeight: 700, color: "#0f172a" }}>Dashboard</h4>
                        <p style={{ margin: "2px 0 0", fontSize: 13, color: "#64748b" }}>Real-time seat occupancy overview</p>
                    </div>
                    <button style={S.refreshBtn} onClick={fetchSummary}>↻ Refresh</button>
                </div>

                {/* ── error banner ── */}
                {error && (
                    <div style={S.errorBanner}>
                        <span>⚠️ {error}</span>
                        <button style={S.errorClose} onClick={() => setError(null)}>✕</button>
                    </div>
                )}

                {/* ── summary cards ── */}
                <div style={{ display: "grid", gridTemplateColumns: summaryColumns, gap: isMobile ? 10 : 16, marginBottom: isMobile ? 16 : 24 }}>
                    {summaryItems.map((item, i) => (
                        <div key={item.label} style={{ background: "#fff", borderRadius: 14, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", gap: isMobile ? 10 : 14, padding: isMobile ? "12px 14px" : "16px 18px", overflow: "hidden" }}>
                            <div style={{ width: isMobile ? 40 : 48, height: isMobile ? 40 : 48, borderRadius: 12, background: CARD_ACCENT[i].grad, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: isMobile ? 18 : 22 }}>
                                {CARD_ACCENT[i].icon}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontSize: isMobile ? 22 : 26, fontWeight: 800, color: "#0f172a", lineHeight: 1 }}>{item.value}</div>
                                <div style={{ fontSize: isMobile ? 11 : 12, color: "#64748b", marginTop: 3, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── controls: floor tabs + search ── */}
                <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", flexWrap: "wrap", gap: 10, alignItems: isMobile ? "stretch" : "center", marginBottom: 8 }}>
                    {!searchQuery && floors.length > 0 && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, overflowX: "auto", paddingBottom: 2 }}>
                            {floors.map((f) => {
                                const active = currentFloor === f.floor_id;
                                return (
                                    <button
                                        key={f.floor_id}
                                        style={{ padding: "7px 16px", borderRadius: 20, border: "1.5px solid", borderColor: active ? "#6366f1" : "#cbd5e1", background: active ? "#6366f1" : "#fff", color: active ? "#fff" : "#64748b", cursor: "pointer", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", boxShadow: active ? "0 2px 8px #6366f155" : "none" }}
                                        onClick={() => handleFloorClick(f.floor_id)}
                                    >
                                        {f.floor_name}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {searchQuery && <p style={{ fontSize: 12, color: "#94a3b8", marginBottom: 12, marginTop: 0 }}>Searching across all floors…</p>}

                {/* ── main: seat grid + detail panel ── */}
                <div style={{ display: "grid", gridTemplateColumns: mainColumns, gap: 16, alignItems: "start" }}>

                    {/* seat grid */}
                    <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", overflow: "hidden" }}>
                        {/* card header */}
                        <div style={{ padding: "20px 20px 0", display: "flex", flexDirection: isMobile ? "column" : "row", flexWrap: "wrap", gap: 10, justifyContent: "space-between", alignItems: "flex-start" }}>
                            <div>
                                <h5 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#0f172a" }}>
                                    {searchQuery ? "Search Results" : "Floor Seat Map"}
                                </h5>
                                <p style={{ margin: "2px 0 0", fontSize: 12, color: "#94a3b8" }}>Click a seat to view details</p>
                            </div>
                            {/* legend */}
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 12px", alignItems: "center" }}>
                                {Object.values(STATUS).map((s) => (
                                    <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                                        <div style={{ width: 10, height: 10, borderRadius: 3, background: s.bg }} />
                                        <span style={{ fontSize: 11, color: "#64748b" }}>{s.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* seat grid */}
                        <div style={{ padding: isMobile ? 12 : 20, display: "grid", gridTemplateColumns: `repeat(auto-fill,minmax(${seatMinCell},1fr))`, gap: isMobile ? 6 : 8 }}>
                            {renderSeats()}
                        </div>
                    </div>

                    {/* detail panel */}
                    <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", overflow: "hidden", position: isTablet ? "static" : "sticky", top: 20 }}>
                        {renderDetail()}
                    </div>
                </div>

            </div>
        </div>
    );
};

// ── Sub-components ───────────────────────────────────────────────────────────

const InfoSection = ({ title, icon, children, last }) => (
    <div style={{ marginBottom: last ? 0 : 8 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", letterSpacing: 0.8, textTransform: "uppercase", padding: "14px 20px 6px", display: "flex", alignItems: "center" }}>
            <span style={{ marginRight: 6 }}>{icon}</span>{title}
        </div>
        <div style={{ padding: "0 20px 4px" }}>{children}</div>
    </div>
);

const InfoRow = ({ label, value, highlight }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "6px 0", borderBottom: "1px solid #f1f5f9" }}>
        <span style={{ fontSize: 13, color: "#64748b", flexShrink: 0 }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 600, maxWidth: "60%", textAlign: "right", wordBreak: "break-word", color: highlight ? "#ef4444" : "#1e293b" }}>
            {value || "—"}
        </span>
    </div>
);

// ── Shared static styles ─────────────────────────────────────────────────────
const S = {
    refreshBtn:  { padding: "8px 18px", border: "1.5px solid #6366f1", borderRadius: 8, background: "#fff", color: "#6366f1", fontWeight: 600, cursor: "pointer", fontSize: 13 },
    errorBanner: { display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, padding: "12px 16px", marginBottom: 16, color: "#dc2626", fontSize: 14 },
    errorClose:  { background: "none", border: "none", cursor: "pointer", color: "#dc2626", fontSize: 16 },
    centeredPad: { padding: "40px 16px", textAlign: "center" },
    spinText:    { marginTop: 12, color: "#94a3b8", fontSize: 13 },
    detailEmpty: { padding: "48px 24px", textAlign: "center" },
    pageLoader:  { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f1f5f9" },
    loaderCard:  { background: "#fff", borderRadius: 16, padding: "40px 56px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", textAlign: "center" },
};

export default Dashboard;
