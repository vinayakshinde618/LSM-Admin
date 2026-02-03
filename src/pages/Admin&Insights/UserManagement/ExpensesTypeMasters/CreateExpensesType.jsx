import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import { saveRecords } from "../../../../services/api.service";
import useFetchById from "../../../../utils/useFetchById";
import Loader from "../../../../components/common/CustomLoader/Loader";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import { validate } from "../../../../components/Valadations/Validate";

const CreateExpenseType = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const schema = localStorage.getItem("schema");
  const tenantId = localStorage.getItem("tenantId");

  const [formData, setFormData] = useState({
    tenant_id: null,
    expense_type_name: "",
    is_active: true,
  });

  const [errors, setErrors] = useState({});
  const [submitLoading, setSubmitLoading] = useState(false);

  const { alertState, showAlert, closeAlert } = useCustomAlert();

  /** Fetch Existing (Edit Mode) */
  const payload = {
    modelName: "expense_type_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const { data, loading } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const f = data[0];
      setFormData({
        tenant_id: f.tenant_id,
        expense_type_name: f.expense_type_name,
        is_active: f.is_active === true,
      });
    }
  }, [data]);

  /** Handle Input */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const finalValue = type === "checkbox" ? checked : value;

    const fieldError = validate("ExpenseTypeCreate", { [name]: finalValue });
    setErrors((prev) => ({ ...prev, [name]: fieldError[name] || null }));

    setFormData((prev) => ({
      ...prev,
      [name]: finalValue,
    }));
  };

  /** Submit */
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate("ExpenseTypeCreate", formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const inputPayload = { ...formData, tenant_id: tenantId };

    const payload = {
      modelName: "expense_type_masters",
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
        message: id ? "Expense Type Updated!" : "Expense Type Created!",
        icon: "success",
      });

      navigate("/expense-type-masters");
    } catch (err) {
      console.error(err);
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
              {(submitLoading || loading) && (
                <Loader color="blue" size={60} blur={true} />
              )}

              <div className="row g-3 align-items-start">
                <div className="col-12 col-sm-6">

                  {/* Expense Type Name */}
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Expense Type Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="expense_type_name"
                      className="form-control font-size-13"
                      value={formData.expense_type_name}
                      onChange={handleChange}
                      placeholder="Enter Expense Type"
                    />
                    {errors.expense_type_name && (
                      <div className="text-danger">{errors.expense_type_name}</div>
                    )}
                  </div>

                </div>

                <div className="col-12 col-sm-6">
                  {/* Active */}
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
                </div>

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
                  onClick={() => navigate("/expense-type-masters")}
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

export default CreateExpenseType;
