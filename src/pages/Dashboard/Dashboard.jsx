import React, { useEffect, useState } from "react";
import { getRecordsGet } from "../../services/api.service";

const Dashboard = () => {
    const [currentFloor, setCurrentFloor] = useState(null);
    const [floors, setFloors] = useState([]);
    const [seats, setSeats] = useState([]);
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [summary, setSummary] = useState({ total: 0, booked: 0, available: 0, near: 0, last: 0 });
    const [loading, setLoading] = useState(true);
    const [seatsLoading, setSeatsLoading] = useState(false);
    const [error, setError] = useState(null);

    // ─── pull tenant / branch once ───
    const tenantId = localStorage.getItem("tenantId");
    const branchId = localStorage.getItem("branchId");

    // ─── 1. mount → fetch summary (includes floor list) ───
    useEffect(() => {
        fetchSummary();
    }, []);

    // ─── 2. whenever currentFloor changes → fetch that floor's seats ───
    useEffect(() => {
        if (currentFloor !== null) {
            fetchSeats(currentFloor);
        }
    }, [currentFloor]);

    // ─── 3. debounced search ───
    useEffect(() => {
        if (!searchQuery) return; // empty → handled by floor change

        const timer = setTimeout(() => {
            fetchSearch(searchQuery);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    // ──────────────────────────────────────────────
    // API calls  (every one uses getRecordsGet)
    // ──────────────────────────────────────────────

    const fetchSummary = async () => {
        try {
            setLoading(true);
            setError(null);

            // GET  /api/dashboard/summary/:tenant_id/:branch_id
            const res = await getRecordsGet({}, `/dashboard/summary/${tenantId}/${branchId}`);

            if (res.success) {
                const d = res.data;
                setSummary({
                    total:     d.total_seats,
                    booked:    d.booked_seats,
                    available: d.available_seats,
                    near:      d.expiring_soon,
                    last:      d.ends_today,
                });

                if (d.floors && d.floors.length > 0) {
                    setFloors(d.floors);
                    setCurrentFloor(d.floors[0].floor_id); // triggers useEffect → fetchSeats
                }
            } else {
                setError(res.message || "Failed to load summary");
            }
        } catch (err) {
            console.error("fetchSummary", err);
            setError("Failed to load dashboard data.");
        } finally {
            setLoading(false);
        }
    };

    const fetchSeats = async (floorId) => {
        try {
            setSeatsLoading(true);
            setError(null);
            setSelectedSeat(null);          // reset detail panel on floor switch

            // GET  /api/dashboard/seats/:tenant_id/:floor_id
            const res = await getRecordsGet({}, `/dashboard/seats/${tenantId}/${floorId}`);

            if (res.success) {
                setSeats(res.data.seats || []);
            } else {
                setError(res.message || "Failed to load seats");
            }
        } catch (err) {
            console.error("fetchSeats", err);
            setError("Failed to load seats.");
        } finally {
            setSeatsLoading(false);
        }
    };

    const fetchSearch = async (query) => {
        try {
            setSeatsLoading(true);
            setError(null);

            // GET  /api/dashboard/search/:tenant_id?q=...
            const res = await getRecordsGet({ q: query }, `/dashboard/search/${tenantId}`);

            if (res.success) {
                // normalise search results into the same shape the seat grid expects
                const mapped = res.data.map((item) => ({
                    id:        item.seat_id,
                    seat_number: item.seat_number,
                    seat_type: "General",
                    status:    "booked",
                    student: {
                        full_name:     item.student_name,
                        student_code:  item.student_code,
                        mobile_number: item.mobile_number,
                    },
                    subscription: {
                        end_date:  item.end_date,
                        plan_name: item.plan_name,
                        slot_type: item.slot_type,
                    },
                    _floorName: item.floor_name,   // extra – only present in search results
                }));
                setSeats(mapped);
            } else {
                setError(res.message || "Search failed");
            }
        } catch (err) {
            console.error("fetchSearch", err);
            setError("Search failed.");
        } finally {
            setSeatsLoading(false);
        }
    };

    // ──────────────────────────────────────────────
    // handlers
    // ──────────────────────────────────────────────

    const handleFloorClick = (floorId) => {
        setSearchQuery("");        // clear search
        setCurrentFloor(floorId);  // triggers useEffect → fetchSeats
    };

    const handleSearchChange = (e) => {
        const val = e.target.value;
        setSearchQuery(val);

        // if user fully clears the box, go back to current-floor view
        if (!val && currentFloor !== null) {
            fetchSeats(currentFloor);
        }
    };

    // ──────────────────────────────────────────────
    // Colour helper
    // ──────────────────────────────────────────────
    const getStatusStyle = (status) => {
        switch (status) {
            case "booked":  return { bg: "#3cb371", text: "#fff" };
            case "near":    return { bg: "#ffa500", text: "#fff" };
            case "last":    return { bg: "#ff4c4c", text: "#fff" };
            case "expired": return { bg: "#6c757d", text: "#fff" };
            default:        return { bg: "#e2e8f0", text: "#1e293b" };   // available
        }
    };

    // ──────────────────────────────────────────────
    // Render – seat grid
    // ──────────────────────────────────────────────
    const renderSeats = () => {
        if (seatsLoading) {
            return (
                <div className="w-100 text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading…</span>
                    </div>
                </div>
            );
        }

        if (!seats || seats.length === 0) {
            return (
                <div className="w-100 text-center py-4 text-muted">
                    {searchQuery ? `No results for "${searchQuery}"` : "No seats on this floor"}
                </div>
            );
        }

        return seats.map((seat) => {
            const { bg, text } = getStatusStyle(seat.status);

            const tip = seat.student
                ? `${seat.student.full_name} • ${seat.subscription?.slot_type || "—"} • Ends: ${
                      seat.subscription?.end_date
                          ? new Date(seat.subscription.end_date).toLocaleDateString()
                          : "—"
                  }`
                : "Available";

            return (
                <div
                    key={seat.id}
                    className="text-center p-2 rounded"
                    style={{
                        background: bg,
                        color: text,
                        cursor: "pointer",
                        transition: "all 0.2s",
                        border: selectedSeat?.id === seat.id
                            ? "3px solid #0d6efd"
                            : "2px solid transparent",
                    }}
                    title={tip}
                    onClick={() => setSelectedSeat(seat)}
                >
                    <div className="fw-bold">{seat.seat_number}</div>
                    <div style={{ fontSize: "10px", fontWeight: 600 }}>{seat.status.toUpperCase()}</div>
                    {/* floor badge – only while viewing search results */}
                    {searchQuery && seat._floorName && (
                        <div style={{ fontSize: "9px", marginTop: 2, opacity: 0.85 }}>{seat._floorName}</div>
                    )}
                </div>
            );
        });
    };

    // ──────────────────────────────────────────────
    // Render – detail panel (right side)
    // ──────────────────────────────────────────────
    const renderDetail = () => {
        if (!selectedSeat) {
            return (
                <div className="text-center text-muted py-5">
                    <div style={{ fontSize: 36 }}>👆</div>
                    <p className="mt-2 mb-0">Click any seat to see details</p>
                </div>
            );
        }

        const s  = selectedSeat;
        const { bg } = getStatusStyle(s.status);

        return (
            <div>
                {/* header strip */}
                <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                        className="d-flex align-items-center justify-content-center fw-bold text-white rounded"
                        style={{ background: bg, width: 52, height: 52, fontSize: 18 }}
                    >
                        {s.seat_number}
                    </div>
                    <div>
                        <div className="fw-bold">{s.student?.full_name || "—"}</div>
                        <small className="text-muted">
                            {s.student?.student_code || (s.status === "available" ? "Available" : "—")}
                        </small>
                    </div>
                </div>

                {/* status badge */}
                <span className="badge mb-3" style={{ background: bg, color: "#fff", fontSize: 12 }}>
                    {s.status.toUpperCase()}
                </span>

                {/* seat info block */}
                <div className="border rounded p-3 mb-3" style={{ background: "#f8fafc" }}>
                    <div className="fw-semibold text-muted small mb-2">SEAT INFO</div>
                    <DetailRow label="Seat Number" value={s.seat_number} />
                    <DetailRow label="Seat Type"   value={s.seat_type || "General"} />
                    {s._floorName && <DetailRow label="Floor" value={s._floorName} />}
                </div>

                {/* student info – only when occupied */}
                {s.student && (
                    <div className="border rounded p-3 mb-3" style={{ background: "#f8fafc" }}>
                        <div className="fw-semibold text-muted small mb-2">STUDENT INFO</div>
                        <DetailRow label="Name"   value={s.student.full_name} />
                        <DetailRow label="Code"   value={s.student.student_code} />
                        <DetailRow label="Mobile" value={s.student.mobile_number} />
                        {s.student.email_id && <DetailRow label="Email" value={s.student.email_id} />}
                    </div>
                )}

                {/* subscription info – only when occupied */}
                {s.subscription && (
                    <div className="border rounded p-3" style={{ background: "#f8fafc" }}>
                        <div className="fw-semibold text-muted small mb-2">SUBSCRIPTION</div>
                        <DetailRow label="Plan"  value={s.subscription.plan_name} />
                        <DetailRow label="Slot"  value={s.subscription.slot_type} />
                        {s.subscription.slot_time && (
                            <DetailRow label="Time" value={s.subscription.slot_time} />
                        )}
                        {s.subscription.start_date && (
                            <DetailRow label="Start" value={new Date(s.subscription.start_date).toLocaleDateString()} />
                        )}
                        {s.subscription.end_date && (
                            <DetailRow label="End"   value={new Date(s.subscription.end_date).toLocaleDateString()} />
                        )}
                        {s.subscription.days_remaining != null && (
                            <DetailRow
                                label="Remaining"
                                value={
                                    s.subscription.days_remaining > 0
                                        ? `${s.subscription.days_remaining} days`
                                        : s.subscription.days_remaining === 0
                                        ? "Ends Today"
                                        : "Expired"
                                }
                            />
                        )}
                        {s.subscription.amount_paid && (
                            <DetailRow label="Amount" value={`₹${s.subscription.amount_paid}`} />
                        )}
                    </div>
                )}

                {/* available placeholder */}
                {!s.student && (
                    <div className="alert alert-info mb-0">
                        This seat is currently <strong>available</strong>.
                    </div>
                )}
            </div>
        );
    };

    // ──────────────────────────────────────────────
    // Main render
    // ──────────────────────────────────────────────

    // full-page spinner only on first load (summary)
    if (loading) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading…</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-vh-100 bg-light">
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />

            <div className="container-fluid p-3 p-md-4">

                {/* ── error banner ── */}
                {error && (
                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                        {error}
                        <button type="button" className="btn-close" onClick={() => setError(null)} />
                    </div>
                )}

                {/* ── summary cards ── */}
                <div className="row g-3 mb-4">
                    <SummaryCard label="Total Seats"   value={summary.total}     icon="📚" />
                    <SummaryCard label="Booked"        value={summary.booked}    icon="✅" />
                    <SummaryCard label="Available"     value={summary.available} icon="🟡" />
                    <SummaryCard label="Expiring Soon" value={summary.near}      icon="⚠️"  colClass="col-6 col-md-6 col-lg" />
                    <SummaryCard label="Ends Today"    value={summary.last}      icon="🔴"  colClass="col-6 col-md-6 col-lg" />
                </div>

                {/* ── floor tabs  (hidden while a search is active) ── */}
                {!searchQuery && floors.length > 0 && (
                    <div className="mb-3">
                        <div className="btn-group w-100 w-md-auto" role="group">
                            {floors.map((f) => (
                                <button
                                    key={f.floor_id}
                                    type="button"
                                    className={`btn ${currentFloor === f.floor_id ? "btn-primary" : "btn-outline-primary"}`}
                                    onClick={() => handleFloorClick(f.floor_id)}
                                >
                                    {f.floor_name}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── search bar ── */}
                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by seat number, student name, code or mobile…"
                        value={searchQuery}
                        onChange={handleSearchChange}
                    />
                    {searchQuery && <small className="text-muted">Searching across all floors…</small>}
                </div>

                {/* ── seat grid  +  detail panel ── */}
                <div className="row g-3">

                    {/* left – seat grid */}
                    <div className="col-12 col-lg-8">
                        <div className="card border-0 shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title mb-1">
                                    {searchQuery ? "Search Results" : "Floor Seat Map"}
                                </h5>
                                <p className="text-muted small mb-3">
                                    Click a seat to view details • Hover for quick info
                                </p>

                                {/* colour legend */}
                                <div className="d-flex flex-wrap gap-3 mb-3">
                                    {[
                                        { label: "Available",  color: "#e2e8f0" },
                                        { label: "Booked",     color: "#3cb371" },
                                        { label: "Expiring",   color: "#ffa500" },
                                        { label: "Ends Today", color: "#ff4c4c" },
                                        { label: "Expired",    color: "#6c757d" },
                                    ].map((l) => (
                                        <div key={l.label} className="d-flex align-items-center gap-1">
                                            <div style={{ width: 14, height: 14, borderRadius: 3, background: l.color, border: "1px solid #ccc" }} />
                                            <small>{l.label}</small>
                                        </div>
                                    ))}
                                </div>

                                <div className="d-grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(60px, 1fr))" }}>
                                    {renderSeats()}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* right – detail panel */}
                    <div className="col-12 col-lg-4">
                        <div className="card border-0 shadow-sm sticky-top" style={{ top: 20 }}>
                            <div className="card-body">
                                {renderDetail()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ──────────────────────────────────────────────
// small reusable sub-components  (kept outside
// the main component so React doesn't recreate
// them on every render)
// ──────────────────────────────────────────────

const SummaryCard = ({ label, value, icon, colClass = "col-6 col-md-4 col-lg" }) => (
    <div className={colClass}>
        <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                    <h6 className="text-muted mb-1 small">{label}</h6>
                    <h3 className="mb-0 fw-bold">{value}</h3>
                </div>
                <div style={{ fontSize: 28 }}>{icon}</div>
            </div>
        </div>
    </div>
);

const DetailRow = ({ label, value }) => (
    <div className="d-flex justify-content-between py-1 border-bottom border-light">
        <small className="text-muted">{label}</small>
        <small className="fw-semibold text-end" style={{ maxWidth: "60%", wordBreak: "break-word" }}>
            {value || "—"}
        </small>
    </div>
);

export default Dashboard;
