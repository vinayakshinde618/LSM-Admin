import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import { saveRecords } from "../../../../services/api.service";
import useFetchById from "../../../../utils/useFetchById";
import Loader from "../../../../components/common/CustomLoader/Loader";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import { validate } from "../../../../components/Valadations/Validate";

const CreateRole = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    role_name: "",
    is_active: true,
  });
  const [errors, setErrors] = useState({});
  const [submitLoading, setSubmitLoading] = useState(false);
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "role_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const {
    data: roleData,
    loading,
    error,
  } = useFetchById("/getRoleById", payload);

  useEffect(() => {
    if (roleData && Array.isArray(roleData) && roleData?.length > 0) {
      const role = roleData[0];
      setFormData({
        role_name: role?.role_name || "",
        is_active: role?.is_active === "Active",
      });
    }
  }, [roleData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const fieldError = validate("RoleCreate", {
      [name]: value,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: fieldError[name] || null,
    }));

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate("RoleCreate", formData);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    const schema = localStorage.getItem("schema");
    const userId = localStorage.getItem("userId");
    const organization_id = localStorage.getItem("organizationId");
    const payload = {
      modelName: "role_masters",
      schema: schema,
      inputData: {
        organization_id: organization_id,
        role_name: formData?.role_name,
        is_active: formData?.is_active ? "Active" : "Inactive",
        created_by: userId,
        updated_by: userId,
      },
    };
    try {
      setSubmitLoading(true);
      let response;
      let action = id ? "updated" : "created";
      let successMessage = `Role ${action} successfully!`;

      if (id) {
        payload.id = parseInt(id);
        response = await saveRecords(payload, "/updateRole");
      } else {
        response = await saveRecords(payload, "/createRole");
      }

      if (response?.code == 0) {
        setSubmitLoading(false);
        await showAlert({
          title: "Error",
          message: response?.message || "Role name already exists",
          icon: "error",
          confirmText: "OK",
          cancelText: "",
        });

        return;
      }
      setSubmitLoading(false);
      await showAlert({
        title: "Success",
        message: successMessage,
        icon: "success",
        confirmText: "",
        cancelText: "",
      });
      navigate("/role-masters");
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitLoading(false);
      await showAlert({
        title: "Error",
        message: "Something went wrong. Please try again.",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
      });
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="form-wrapper position-relative">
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
              Fields marked with <span className="text-danger fw-bold">*</span>{" "}
              are required.
            </p>
            <form onSubmit={handleFormSubmit}>
              {(submitLoading || loading) && (
                <Loader color="blue" size={60} blur={true} />
              )}

              <div className="row mb-3 align-items-center">
                <div className="col-12 col-sm-6">
                  <div className="mb-3">
                    <label
                      htmlFor="role_name"
                      className="form-label custom-label">
                      Role <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="role_name"
                      placeholder="Enter Role"
                      className={`form-control font-size-13 ${
                        errors?.role_name ? "is-invalid" : ""
                      }`}
                      value={formData?.role_name}
                      onChange={handleChange}
                      autoComplete="off"
                    />
                    <div className="custom-error-message">
                      {errors?.role_name && (
                        <div className="text-danger">{errors?.role_name}</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6 mt-3 d-flex align-items-center">
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      name="is_active"
                      type="checkbox"
                      checked={formData.is_active}
                      onChange={handleChange}
                    />
                  </div>
                  <label className="form-label me-2 custom-label">Status</label>
                </div>
              </div>
              <div className="mt-3 d-flex gap-3">
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100px", fontSize: "13px" }}
                  disabled={submitLoading}
                  >
                 {submitLoading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Saving...
                    </>
                  ) : (
                    id ? "Update" : "Create"
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/role-masters")}
                  className="btn btn-secondary"
                  style={{ width: "100px", fontSize: "13px" }}>
                  {"Cancel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRole;
