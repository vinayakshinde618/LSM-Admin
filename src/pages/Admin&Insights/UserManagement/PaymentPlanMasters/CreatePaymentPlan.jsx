import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import { saveRecords } from "../../../../services/api.service";
import useFetchById from "../../../../utils/useFetchById";
import Loader from "../../../../components/common/CustomLoader/Loader";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import { validate } from "../../../../components/Valadations/Validate";

const CreatePaymentPlan = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const schema = localStorage.getItem("schema");
  const tenantId = localStorage.getItem("tenantId");

  const [formData, setFormData] = useState({
    tenant_id: null,
    plan_name: "",
    duration_days: "",
    slot_applicable: "",
    amount: "",
    is_refundable: false,
    is_active: true,
  });

  const [errors, setErrors] = useState({});
  const [submitLoading, setSubmitLoading] = useState(false);

  const planNameOptions = [
    { label: "Monthly", value: "Monthly" },
    { label: "Half-Day Monthly", value: "Half-Day Monthly" },
    { label: "Hourly", value: "Hourly" },
    { label: "Custom", value: "Custom" },
  ];

  const slotApplicableOptions = [
    { label: "Morning", value: "Morning" },
    { label: "Evening", value: "Evening" },
    { label: "Full Day", value: "Full Day" },
  ];

  const { alertState, showAlert, closeAlert } = useCustomAlert();

  /** Fetch Existing */
  const payload = {
    modelName: "payment_plans",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const { data, loading } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const p = data[0];

      setFormData({
        tenant_id: p.tenant_id,
        plan_name: p.plan_name,
        duration_days: p.duration_days,
        slot_applicable: p.slot_applicable,
        amount: p.amount,
        is_refundable: p.is_refundable === true,
        is_active: p.is_active === true,
      });
    }
  }, [data]);

  /** Handle Text/Checkbox Input */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    let finalValue = type === "checkbox" ? checked : value;

    const fieldError = validate("PaymentPlanCreate", { [name]: finalValue });

    setErrors((prev) => ({ ...prev, [name]: fieldError[name] || null }));
    setFormData((prev) => ({ ...prev, [name]: finalValue }));
  };

  /** Handle Select Input */
  const handleSelect = (key, option) => {
    const val = option?.value || "";

    const fieldError = validate("PaymentPlanCreate", { [key]: val });
    setErrors((prev) => ({ ...prev, [key]: fieldError[key] || null }));

    setFormData((prev) => ({ ...prev, [key]: val }));
  };

  /** Submit */
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate("PaymentPlanCreate", formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const inputPayload = {
      ...formData,
      duration_days: formData.duration_days ? parseInt(formData.duration_days) : null,
      amount: formData.amount ? parseFloat(formData.amount) : null,
      tenant_id: tenantId
    };

    const payload = {
      modelName: "payment_plans",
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
        message: id ? "Payment Plan updated!" : "Payment Plan created!",
        icon: "success",
      });

      navigate("/payment-plan-masters");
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

      {/* ALERT MODAL */}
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
              {(submitLoading || loading) && <Loader color="blue" size={60} blur={true} />}

              <div className="row g-3 align-items-start">

                {/* LEFT COLUMN */}
                <div className="col-12 col-sm-6">

                  {/* Plan Name */}
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Plan Name <span className="text-danger">*</span>
                    </label>
                    <Select
                      options={planNameOptions}
                      value={planNameOptions.find((x) => x.value === formData.plan_name)}
                      onChange={(opt) => handleSelect("plan_name", opt)}
                      placeholder="Select Plan Name"
                      isSearchable
                    />
                    {errors.plan_name && <div className="text-danger">{errors.plan_name}</div>}
                  </div>

                  {/* Duration */}
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Duration (Days) <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      name="duration_days"
                      className="form-control font-size-13"
                      value={formData.duration_days}
                      onChange={handleChange}
                      placeholder="Enter Number of Days"
                    />
                    {errors.duration_days && (
                      <div className="text-danger">{errors.duration_days}</div>
                    )}
                  </div>

                </div>

                {/* RIGHT COLUMN */}
                <div className="col-12 col-sm-6">

                  {/* Slot Applicable */}
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Slot Applicable <span className="text-danger">*</span>
                    </label>
                    <Select
                      options={slotApplicableOptions}
                      value={slotApplicableOptions.find((x) => x.value === formData.slot_applicable)}
                      onChange={(opt) => handleSelect("slot_applicable", opt)}
                      placeholder="Select Slot"
                      isSearchable
                    />
                    {errors.slot_applicable && (
                      <div className="text-danger">{errors.slot_applicable}</div>
                    )}
                  </div>

                  {/* Amount */}
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Amount (₹) <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      name="amount"
                      className="form-control font-size-13"
                      value={formData.amount}
                      onChange={handleChange}
                      placeholder="Enter Amount"
                    />
                    {errors.amount && <div className="text-danger">{errors.amount}</div>}
                  </div>

                </div>
              </div>

              {/* Refundable Switch */}
              <div className="mb-3 mt-2 d-flex align-items-center">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    name="is_refundable"
                    type="checkbox"
                    checked={formData.is_refundable}
                    onChange={handleChange}
                  />
                </div>
                <label className="form-label ms-2 custom-label">Refundable</label>
              </div>

              {/* Active Switch */}
              <div className="mb-3 d-flex align-items-center">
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
                  onClick={() => navigate("/payment-plan-masters")}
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

export default CreatePaymentPlan;
