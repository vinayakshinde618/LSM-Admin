import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import { getRecords, saveRecords } from "../../../../services/api.service";
import useFetchById from "../../../../utils/useFetchById";
import Loader from "../../../../components/common/CustomLoader/Loader";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import { validate } from "../../../../components/Valadations/Validate";

const CreateSeatSlot = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const schema = localStorage.getItem("schema");
  const tenantId = localStorage.getItem("tenantId");

  const [formData, setFormData] = useState({
    tenant_id: null,
    slot_name: "",
    slot_type: "",
    start_time: "",
    end_time: "",
    is_active: true,
  });

  const [errors, setErrors] = useState({});
  const [submitLoading, setSubmitLoading] = useState(false);

  const slotTypeOptions = [
    { label: "Morning", value: "Morning" },
    { label: "Evening", value: "Evening" },
    { label: "Full Day", value: "Full Day" },
  ];

  const { alertState, showAlert, closeAlert } = useCustomAlert();

  // Fetch Existing Seat Slot
  const payload = {
    modelName: "seat_slot_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const { data, loading } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const s = data[0];

      setFormData({
        tenant_id: s.tenant_id,
        slot_name: s.slot_name,
        slot_type: s.slot_type,
        start_time: s.start_time ? s.start_time.split("T")[1].slice(0, 5) : "",
        end_time: s.end_time ? s.end_time.split("T")[1].slice(0, 5) : "",
        is_active: s.is_active === true,
      });
    }
  }, [data]);


  // Input Change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    let finalValue = type === "checkbox" ? checked : value;

    const fieldError = validate("SeatSlotCreate", { [name]: finalValue });

    setErrors((prev) => ({ ...prev, [name]: fieldError[name] || null }));
    setFormData((prev) => ({ ...prev, [name]: finalValue }));
  };

  // Select Change
  const handleSelect = (key, option) => {
    const val = option?.value || "";

    const fieldError = validate("SeatSlotCreate", { [key]: val });
    setErrors((prev) => ({ ...prev, [key]: fieldError[key] || null }));

    setFormData((prev) => ({ ...prev, [key]: val }));
  };

  // Submit
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate("SeatSlotCreate", formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const inputPayload = {
      ...formData,
      start_time: formData.start_time ? `2025-01-01T${formData.start_time}:00` : null,
      end_time: formData.end_time ? `2025-01-01T${formData.end_time}:00` : null,
      tenant_id: tenantId
    };

    const payload = {
      modelName: "seat_slot_masters",
      schema: schema,
      inputData: inputPayload,
    };

    if (id) payload.id = parseInt(id);

    try {
      setSubmitLoading(true);

      const response = await saveRecords(payload, "/updaterelationaldata");

      if (response?.code === 0) {
        await showAlert({
          title: "Error",
          message: response?.message || "Validation error!",
          icon: "error",
        });
        return;
      }

      await showAlert({
        title: "Success",
        message: id ? "Seat Slot updated!" : "Seat Slot created!",
        icon: "success",
      });

      navigate("/seat-slot-masters");
    } catch (err) {
      console.error("FORM ERROR", err);
      await showAlert({
        title: "Error",
        message: "Something went wrong!",
        icon: "error",
      });
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <>
      <CustomBreadcrumb />

      <CustomModal
        isOpen={alertState.isOpen}
        onClose={closeAlert}
        title={alertState.title}
        message={alertState.message}
        icon={alertState.icon}
        confirmText={alertState.confirmText}
        cancelText={alertState.cancelText}
        resolve={alertState.resolve}
      />

      <div className="maincontainerwrapper">
        <div className="card">
          <div className="container-fluid p-4">

            <p className="text-muted pb-1">
              Fields marked with <span className="text-danger fw-bold">*</span> are required.
            </p>

            <form onSubmit={handleFormSubmit}>
              {(submitLoading || loading) && (
                <Loader color="blue" size={60} blur={true} />
              )}

              <div className="row g-3 align-items-start">

                {/* LEFT COLUMN */}
                <div className="col-12 col-sm-6">

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Slot Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="slot_name"
                      className="form-control font-size-13"
                      value={formData.slot_name}
                      onChange={handleChange}
                      placeholder="Enter Slot Name"
                    />
                    {errors.slot_name && (
                      <div className="text-danger">{errors.slot_name}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Slot Type <span className="text-danger">*</span>
                    </label>
                    <Select
                      options={slotTypeOptions}
                      value={slotTypeOptions.find((x) => x.value === formData.slot_type)}
                      onChange={(opt) => handleSelect("slot_type", opt)}
                      placeholder="Select Slot Type"
                      isSearchable
                    />
                    {errors.slot_type && (
                      <div className="text-danger">{errors.slot_type}</div>
                    )}
                  </div>

                </div>

                {/* RIGHT COLUMN */}
                <div className="col-12 col-sm-6">

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Start Time <span className="text-danger">*</span>
                    </label>
                    <input
                      type="time"
                      name="start_time"
                      className="form-control font-size-13"
                      value={formData.start_time}
                      onChange={handleChange}
                    />
                    {errors.start_time && (
                      <div className="text-danger">{errors.start_time}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      End Time <span className="text-danger">*</span>
                    </label>
                    <input
                      type="time"
                      name="end_time"
                      className="form-control font-size-13"
                      value={formData.end_time}
                      onChange={handleChange}
                    />
                    {errors.end_time && (
                      <div className="text-danger">{errors.end_time}</div>
                    )}
                  </div>

                </div>
              </div>

              {/* Active Switch */}
              <div className="mb-3 mt-3 d-flex align-items-center">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    name="is_active"
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={handleChange}
                  />
                </div>
                <label className="form-label ms-2 custom-label">Active</label>
              </div>

              {/* Buttons */}
              <div className="mt-3 d-flex gap-3">
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100px", fontSize: "13px" }}
                  disabled={submitLoading}
                >
                  {submitLoading ? "Saving..." : id ? "Update" : "Create"}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/seat-slot-masters")}
                  className="btn btn-secondary"
                  style={{ width: "100px", fontSize: "13px" }}
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateSeatSlot;
