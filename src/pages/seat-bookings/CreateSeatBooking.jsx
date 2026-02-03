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

const CreateSeatBooking = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const schema = localStorage.getItem("schema");
    const userId = 1;

    const [formData, setFormData] = useState({
        branch_id: null,
        floor_id: null,
        student_id: null,
        seat_id: null,
        // slot_id: null,
        plan_id: null,
        start_date: "",
        end_date: "",
        status: 1,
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

            setBranchSelect({ label: booking.branch_name, value: booking.branch_id });
            setFloorSelect({ label: booking.floor_name, value: booking.floor_id });
            setStudentSelect({ label: booking.full_name, value: booking.student_id });
            setSeatSelect({ label: booking.seat_number, value: booking.seat_id });
            //   setSlotSelect({ label: booking.slot_name, value: booking.slot_id });
            setPlanSelect({ label: booking.plan_name, value: booking.plan_id });
        }
    }, [data, id]);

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
                include: [
                    {
                        model: "seat_bookings",
                        as: "seat_bookings",
                        where: { status: 1 },
                        required: false, // IMPORTANT
                    },
                ],
                whereCondition: {
                    floor_id: floorSelect.value,
                },
            };

            const res = await getRecords(payload, "/getRecords");

            if (res?.data) {
                // ✅ Filter seats with NO active bookings
                const availableSeats = res.data
                    .filter(seat => !seat.seat_bookings || seat.seat_bookings.length === 0)
                    .map(seat => ({
                        label: seat.seat_number,
                        value: seat.id,
                    }));

                setSeatOptions(availableSeats);
            }
        };

        fetchAvailableSeats();
    }, [floorSelect]);


    /* ================= HANDLERS ================= */

    const handleSelect = (field, setter) => (option) => {
        setter(option);
        setFormData(prev => ({ ...prev, [field]: option?.value || null }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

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

                        <SelectField label="Branch" options={branchOptions} value={branchSelect} onChange={handleSelect("branch_id", setBranchSelect)} />
                        <SelectField label="Floor" options={floorOptions} value={floorSelect} onChange={handleSelect("floor_id", setFloorSelect)} />
                        <SelectField label="Student" options={studentOptions} value={studentSelect} onChange={handleSelect("student_id", setStudentSelect)} />
                        <SelectField label="Seat" options={seatOptions} value={seatSelect} onChange={handleSelect("seat_id", setSeatSelect)} />
                        {/* <SelectField label="Slot" options={slotOptions} value={slotSelect} onChange={handleSelect("slot_id", setSlotSelect)} /> */}
                        <SelectField label="Plan" options={planOptions} value={planSelect} onChange={handleSelect("plan_id", setPlanSelect)} />

                        <div className="row">
                            <div className="col-md-6">
                                <label>Start Date</label>
                                <input type="date" name="start_date" className="form-control" onChange={handleChange} />
                            </div>
                            <div className="col-md-6">
                                <label>End Date</label>
                                <input type="date" name="end_date" className="form-control" onChange={handleChange} />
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
