import React, { useEffect, useState } from "react";

const Dashboard = () => {
    const seatsPerFloor = 60;
    const [currentFloor, setCurrentFloor] = useState(1);
    const [floors, setFloors] = useState({});
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");

    // Create sample seats
    const randomDate = (fromDays) => {
        const today = new Date();
        const d = new Date(today);
        d.setDate(today.getDate() + fromDays);
        return d.toISOString().slice(0, 10);
    };

    const makeSampleSeats = (floor) => {
        const arr = [];
        for (let i = 1; i <= seatsPerFloor; i++) {
            const id = (floor - 1) * seatsPerFloor + i;
            const stateRand = Math.random();
            let status = "available",
                student = null,
                start = null,
                end = null,
                type = "Full Day",
                paid = "0";

            if (stateRand > 0.4) {
                status = "booked";
                const daysLeft = Math.floor(Math.random() * 10) - 3;
                start = randomDate(-20);
                end = randomDate(daysLeft);
                if (daysLeft <= 0 && Math.random() > 0.3) status = daysLeft === 0 ? "last" : "expired";
                if (daysLeft > 0 && daysLeft <= 3) status = "near";
                type = Math.random() > 0.5 ? "Half Day" : "Full Day";
                student = `Student ${id}`;
                paid = `₹${Math.floor(Math.random() * 2000 + 500)}`;
            }
            arr.push({ id, status, student, start, end, type, paid });
        }
        return arr;
    };

    // Initialize floors
    useEffect(() => {
        setFloors({
            1: makeSampleSeats(1),
            2: makeSampleSeats(2),
            3: makeSampleSeats(3),
        });
    }, []);

    // Handle seat selection
    const selectSeat = (seat) => {
        setSelectedSeat(seat);
    };

    // Render seats for the current floor
    const renderSeats = () => {
        if (!floors[currentFloor]) return null;

        const data = floors[currentFloor].filter((s) =>
            s.student?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            String(s.id).includes(searchQuery) ||
            !searchQuery
        );

        return data.map((seat) => {
            let bgColor = "#e2e8f0";
            let textColor = "#1e293b";

            if (seat.status === "booked") {
                bgColor = "#3cb371";
                textColor = "#fff";
            } else if (seat.status === "near") {
                bgColor = "#ffa500";
                textColor = "#fff";
            } else if (seat.status === "last") {
                bgColor = "#ff4c4c";
                textColor = "#fff";
            }

            return (
                <div
                    key={seat.id}
                    className="text-center p-2 rounded cursor-pointer transition-all"
                    style={{
                        background: bgColor,
                        color: textColor,
                        cursor: "pointer",
                        transition: "all 0.2s"
                    }}
                    title={seat.student ? `${seat.student} • ${seat.type} • Ends: ${seat.end}` : "Available"}
                    onClick={() => selectSeat(seat)}
                >
                    <div className="fw-bold">{seat.id}</div>
                    <div style={{ fontSize: "10px", fontWeight: 600 }}>{seat.status.toUpperCase()}</div>
                </div>
            );
        });
    };

    // Summary counts
    const updateSummary = () => {
        const all = Object.values(floors).flat();
        const total = all.length;
        const booked = all.filter((s) => ["booked", "near", "last"].includes(s.status)).length;
        const available = all.filter((s) => s.status === "available").length;
        const near = all.filter((s) => s.status === "near").length;
        const last = all.filter((s) => s.status === "last").length;
        return { total, booked, available, near, last };
    };

    const summary = updateSummary();

    return (
        <div className="min-vh-100 bg-light">
            <link
                href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
                rel="stylesheet"
            />

            <div className="container-fluid p-3 p-md-4">
                {/* Summary Cards */}
                <div className="row g-3 mb-4">
                    <div className="col-6 col-md-4 col-lg">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted mb-1 small">Total Seats</h6>
                                    <h3 className="mb-0 fw-bold">{summary.total}</h3>
                                </div>
                                <div style={{ fontSize: "28px" }}>📚</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-md-4 col-lg">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted mb-1 small">Booked</h6>
                                    <h3 className="mb-0 fw-bold">{summary.booked}</h3>
                                </div>
                                <div style={{ fontSize: "28px" }}>✅</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-md-4 col-lg">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted mb-1 small">Available</h6>
                                    <h3 className="mb-0 fw-bold">{summary.available}</h3>
                                </div>
                                <div style={{ fontSize: "28px" }}>🟡</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-md-6 col-lg">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted mb-1 small">Expiring Soon</h6>
                                    <h3 className="mb-0 fw-bold">{summary.near}</h3>
                                </div>
                                <div style={{ fontSize: "28px" }}>⚠️</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-6 col-lg">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="text-muted mb-1 small">Ends Today</h6>
                                    <h3 className="mb-0 fw-bold">{summary.last}</h3>
                                </div>
                                <div style={{ fontSize: "28px" }}>🔴</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floor Tabs */}
                <div className="mb-4">
                    <div className="btn-group w-100 w-md-auto" role="group">
                        {[1, 2, 3].map((f) => (
                            <button
                                key={f}
                                type="button"
                                className={`btn ${currentFloor === f ? 'btn-primary' : 'btn-outline-primary'}`}
                                onClick={() => setCurrentFloor(f)}
                            >
                                Floor {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Seat Map + Right Panel */}
                <div className="col-12">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <h5 className="card-title mb-1">Floor Seat Map</h5>
                            <p className="text-muted small mb-3">
                                Click a seat to view details • Hover for quick info
                            </p>
                            <div
                                className="d-grid gap-2"
                                style={{
                                    gridTemplateColumns: "repeat(auto-fill, minmax(60px, 1fr))"
                                }}
                            >
                                {renderSeats()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;