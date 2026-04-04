import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import { getRecords, saveRecords } from "../../services/api.service";
import useFetchById from "../../utils/useFetchById";
import Loader from "../../components/common/CustomLoader/Loader";
import { useCustomAlert } from "../../components/common/CustomModal/useCustomAlert";
import CustomModal from "../../components/common/CustomModal/CustomModal";
import { validate } from "../../components/Valadations/Validate";

/* ─── Date helpers ─────────────────────────────────────────────────────────── */
const getTodayStr = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
};

const addDays = (dateStr, days) => {
    const d = new Date(dateStr);
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
};

const CreateSeatBooking = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const schema = localStorage.getItem("schema");
    const userId = localStorage.getItem("userId");;
    const tenantId = localStorage.getItem("tenantId");;

    const [formData, setFormData] = useState({
        branch_id: null,
        floor_id: null,
        student_id: null,
        seat_id: null,
        // slot_id: null,
        plan_id: null,
        start_date: getTodayStr(),   // auto-set to today for new bookings
        end_date: "",
        status: 1,
        is_active: true
    });

    const [errors, setErrors] = useState({});
    const [submitLoading, setSubmitLoading] = useState(false);
    const { alertState, showAlert, closeAlert } = useCustomAlert();

    // Select states
    const [branchOptions, setBranchOptions] = useState([]);
    const [floorOptions, setFloorOptions] = useState([]);
    const [studentOptions, setStudentOptions] = useState([]);
    const [seatOptions, setSeatOptions] = useState([]);
    const [slotOptions, setSlotOptions] = useState([]);
    const [planOptions, setPlanOptions] = useState([]);

    const [branchSelect, setBranchSelect] = useState(null);
    const [floorSelect, setFloorSelect] = useState(null);
    const [studentSelect, setStudentSelect] = useState(null);
    const [seatSelect, setSeatSelect] = useState(null);
    const [slotSelect, setSlotSelect] = useState(null);
    const [planSelect, setPlanSelect] = useState(null);

    /* ================= FETCH FOR EDIT ================= */

    const payloadById = {
        modelName: "seat_bookings",
        schema,
        whereCondition: { id: parseInt(id) },
    };

    const { data, loading } = useFetchById("/getRecords", payloadById);

    useEffect(() => {
        if (id && data?.length) {
            const booking = data[0];
            setFormData({ ...booking });
        }
    }, [data, id]);
    useEffect(() => {
        if (!id || !data?.length || !branchOptions.length) return;
        const booking = data[0];
        const branch = branchOptions.find(b => b.value === booking.branch_id);
        if (branch) setBranchSelect(branch);
    }, [branchOptions, data, id]);
    useEffect(() => {
        if (!id || !data?.length || !floorOptions.length) return;
        const booking = data[0];
        const floor = floorOptions.find(f => f.value === booking.floor_id);
        if (floor) setFloorSelect(floor);
    }, [floorOptions, data, id]);
    useEffect(() => {
        if (!id || !data?.length || !studentOptions.length) return;
        const booking = data[0];
        const student = studentOptions.find(s => s.value === booking.student_id);
        if (student) setStudentSelect(student);
    }, [studentOptions, data, id]);
    useEffect(() => {
        if (!id || !data?.length || !seatOptions.length) return;
        const booking = data[0];
        const seat = seatOptions.find(s => s.value === booking.seat_id);
        if (seat) setSeatSelect(seat);
    }, [seatOptions, data, id]);
    useEffect(() => {
        if (!id || !data?.length || !planOptions.length) return;
        const booking = data[0];
        const plan = planOptions.find(p => p.value === booking.plan_id);
        if (plan) setPlanSelect(plan);   // plan already has amount & duration_days
    }, [planOptions, data, id]);


    /* ================= DROPDOWNS ================= */

    const fetchOptions = async (model, setter, mapFn, where = {}) => {
        const res = await getRecords(
            { modelName: model, schema, whereCondition: where },
            "/getRecords"
        );
        if (res?.data) setter(res.data.map(mapFn));
    };

    useEffect(() => {
        fetchOptions("branch_masters", setBranchOptions, i => ({
            label: i.branch_name,
            value: i.id,
        }));
        fetchOptions("student_masters", setStudentOptions, i => ({
            label: i.full_name,
            value: i.id,
        }));
        // fetchOptions("slot_masters", setSlotOptions, i => ({
        //   label: i.slot_name,
        //   value: i.id,
        // }));
        fetchOptions("payment_plans", setPlanOptions, i => ({
            label: i.plan_name,
            value: i.id,
            amount: i.amount,               // stored for read-only display
            duration_days: i.duration_days, // stored for end_date calculation
        }));
    }, []);

    useEffect(() => {
        if (branchSelect) {
            fetchOptions(
                "floor_masters",
                setFloorOptions,
                i => ({ label: i.floor_name, value: i.id }),
                { branch_id: branchSelect.value }
            );
        }
    }, [branchSelect]);

    useEffect(() => {
        if (!floorSelect) return;

        const fetchAvailableSeats = async () => {
            const payload = {
                modelName: "seat_masters",
                schema,
                // include: [
                //     {
                //         model: "seat_bookings",
                //         as: "seat_bookings",
                //         where: { status: 1 },
                //         required: false,
                //     },
                // ],
                whereCondition: {
                    floor_id: floorSelect.value,
                },
            };

            const res = await getRecords(payload, "/getRecords");

            if (res?.data) {
                const bookingSeatId = id ? data?.[0]?.seat_id : null;

                const availableSeats = res.data
                    .filter(seat => {
                        // ✅ allow seat if no active booking
                        if (!seat.seat_bookings || seat.seat_bookings.length === 0) {
                            return true;
                        }

                        // ✅ allow seat if it's the current booking seat (EDIT MODE)
                        if (bookingSeatId && seat.id === bookingSeatId) {
                            return true;
                        }

                        return false;
                    })
                    .map(seat => ({
                        label: seat.seat_number,
                        value: seat.id,
                    }));

                setSeatOptions(availableSeats);
            }
        };

        fetchAvailableSeats();
    }, [floorSelect, id, data]);


    /* ================= HANDLERS ================= */

    const handleSelect = (field, setter) => (option) => {
        setter(option);
        setFormData(prev => ({ ...prev, [field]: option?.value || null }));
    };

    // Custom plan handler: sets plan, then auto-fills start & end dates
    const handlePlanSelect = (option) => {
        setPlanSelect(option);
        if (!option) {
            setFormData(prev => ({ ...prev, plan_id: null }));
            return;
        }

        setFormData(prev => {
            const startDate = prev.start_date || getTodayStr();
            const endDate = option.duration_days
                ? addDays(startDate, option.duration_days)
                : prev.end_date;
            return {
                ...prev,
                plan_id: option.value,
                start_date: startDate,
                end_date: endDate,
            };
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Recalculate end_date whenever start_date changes (if a plan is already selected)
    useEffect(() => {
        if (planSelect?.duration_days && formData.start_date) {
            const endDate = addDays(formData.start_date, planSelect.duration_days);
            setFormData(prev => ({ ...prev, end_date: endDate }));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [formData.start_date]);

    /* ================= SUBMIT ================= */

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validate("SeatBookingCreate", formData);
        if (Object.keys(validationErrors).length) {
            setErrors(validationErrors);
            return;
        }

        try {
            setSubmitLoading(true);

            const payload = {
                modelName: "seat_bookings",
                schema,
                inputData: {
                    ...formData,
                    tenant_id: tenantId,
                    created_by: userId,
                    updated_by: userId,
                },
            };

            if (id) payload.id = parseInt(id);

            const response = await saveRecords(payload, "/updaterelationaldata");

            if (response?.code === 0) {
                await showAlert({
                    title: "Error",
                    message: response.message,
                    icon: "error",
                });
                return;
            }

            await showAlert({
                title: "Success",
                message: `Seat Booking ${id ? "updated" : "created"} successfully`,
                icon: "success",
            });

            navigate("/seat-booking");
        } catch (err) {
            console.error(err);
        } finally {
            setSubmitLoading(false);
        }
    };

    /* ================= UI ================= */

    return (
        <>
            <CustomBreadcrumb />
            <CustomModal {...alertState} onClose={closeAlert} />

            <div className="maincontainerwrapper">
                <div className="card p-4">
                    <form onSubmit={handleSubmit}>
                        {(loading || submitLoading) && <Loader blur />}

                        <div className="row">
                            <div className="col-md-6">
                                <SelectField
                                    label="Branch"
                                    options={branchOptions}
                                    value={branchSelect}
                                    onChange={handleSelect("branch_id", setBranchSelect)}
                                />
                            </div>

                            <div className="col-md-6">
                                <SelectField
                                    label="Floor"
                                    options={floorOptions}
                                    value={floorSelect}
                                    onChange={handleSelect("floor_id", setFloorSelect)}
                                />
                            </div>

                            <div className="col-md-6">
                                <SelectField
                                    label="Student"
                                    options={studentOptions}
                                    value={studentSelect}
                                    onChange={handleSelect("student_id", setStudentSelect)}
                                />
                            </div>

                            <div className="col-md-6">
                                <SelectField
                                    label="Seat"
                                    options={seatOptions}
                                    value={seatSelect}
                                    onChange={handleSelect("seat_id", setSeatSelect)}
                                />
                            </div>

                            {/* ── Plan + read-only plan details ── */}
                            <div className="col-md-6">
                                <SelectField
                                    label="Plan"
                                    options={planOptions}
                                    value={planSelect}
                                    onChange={handlePlanSelect}
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Plan Amount (₹)</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={planSelect?.amount ?? ""}
                                    readOnly
                                    placeholder="—"
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Duration (Days)</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={planSelect?.duration_days ?? ""}
                                    readOnly
                                    placeholder="—"
                                />
                            </div>

                            {/* ── Dates ── */}
                            <div className="col-md-6">
                                <label className="form-label">Start Date</label>
                                <input
                                    type="date"
                                    name="start_date"
                                    className="form-control"
                                    value={formData.start_date?.split("T")[0] || ""}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">End Date</label>
                                <input
                                    type="date"
                                    name="end_date"
                                    className="form-control"
                                    value={formData.end_date?.split("T")[0] || ""}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="mt-4 d-flex gap-3">
                            <button className="btn btn-primary">{id ? "Update" : "Create"}</button>
                            <button type="button" className="btn btn-secondary" onClick={() => navigate("/seat-booking")}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default CreateSeatBooking;

/* ===== Reusable Select Field ===== */
const SelectField = ({ label, options, value, onChange }) => (
    <div className="mb-3">
        <label className="form-label">{label}</label>
        <Select options={options} value={value} onChange={onChange} isClearable />
    </div>
);
