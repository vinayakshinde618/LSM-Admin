import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import { getRecords, saveRecords } from "../../../../services/api.service";
import useFetchById from "../../../../utils/useFetchById";
import Loader from "../../../../components/common/CustomLoader/Loader";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import { validate } from "../../../../components/Valadations/Validate";
import JoditEditor from "jodit-react";
import Select from "react-select";

const CreateTermsAndConditions = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const [formData, setFormData] = useState({
    organization_id: null,
    // branch_id: null,
    term_and_condition: "",
    is_active: true,
  });
  // const [branchSelect, setBranchSelect] = useState("");
  // const [branchOptions, setBranchOptions] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitLoading, setSubmitLoading] = useState(false);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "term_and_condition_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const {
    data: termsAndConditionData,
    loading,
    error,
  } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (
      termsAndConditionData &&
      Array.isArray(termsAndConditionData) &&
      termsAndConditionData.length > 0
    ) {
      const termsAndCondition = termsAndConditionData[0]; // Extract the first object from the array
      // getBranchData(termsAndCondition?.branch_id);
      setFormData({
        // organization_id: termsAndCondition.organization_id,
        // branch_id: termsAndCondition.branch_id,
        term_and_condition: termsAndCondition.term_and_condition || "",
        is_active: termsAndCondition.is_active === "Active",
      });
    }
  }, [termsAndConditionData]);


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldError = validate("TermsAndConditionCreate", {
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
    const newErrors = validate("TermsAndConditionCreate", formData);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (
      formData.term_and_condition === "<p><br></p>" ||
      formData.term_and_condition === ""
    ) {
      await showAlert({
        title: "Warning",
        message: "Term and Condition field cannot be empty.",
        icon: "warning",
        confirmText: "OK",
        cancelText: "",
      });
      return;
    }
    setErrors({});

    const schema = localStorage.getItem("schema") || "public";
    const userId = localStorage.getItem("userId");
    const organizationId = localStorage.getItem("organizationId");
    const tenantId = localStorage.getItem("tenantId");

    const payload = {
      modelName: "term_and_condition_masters",
      schema: schema,
      inputData: {
        organization_id: organizationId,
        // branch_id: formData.branch_id,
        term_and_condition: formData.term_and_condition,
        is_active: formData.is_active ? "Active" : "Inactive",
        created_by: userId,
        updated_by: userId,
        tenant_id: tenantId
      },
    };

    try {
      setSubmitLoading(true);
      let response;
      let action = id ? "updated" : "created";
      let successMessage = `Term & Conditions ${action} successfully!`;
      if (id) {
        payload.id = parseInt(id);
        response = await saveRecords(payload, "/updaterelationaldata");
      } else {
        response = await saveRecords(payload, "/updaterelationaldata");
      }

      setSubmitLoading(false);
      if (response?.code == 0) {
        setSubmitLoading(false);
        await showAlert({
          title: "Error",
          message: response?.message || "Validation error occurred!",
          icon: "error",
          confirmText: "OK",
          cancelText: "",
        });

        return;
      }

      await showAlert({
        title: "Success",
        message: successMessage,
        icon: "success",
        confirmText: "",
        cancelText: "",
      });
      setFormData({
        privacy_and_policy: "",
        is_active: false,
      });
      navigate("/terms-and-conditions-masters");
    } catch (error) {
      setSubmitLoading(false);
      console.error("Error submitting form:", error);
      await showAlert({
        title: "Error",
        message: response?.message || "Something went wrong. Please try again.",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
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
              Fields marked with <span className="text-danger fw-bold">*</span>{" "}
              are required.
            </p>
            <form onSubmit={handleFormSubmit}>
              {(submitLoading || loading) && (
                <Loader color="blue" size={60} blur={true} />
              )}
              <div className="row mb-3">
                <div className="col-12">
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Term and Condition <span className="text-danger">*</span>
                    </label>

                    <JoditEditor
                      value={formData.term_and_condition || ""}
                      onBlur={(newContent) => {
                        handleChange({
                          target: {
                            name: "term_and_condition",
                            value: newContent,
                          },
                        });
                      }}
                      onChange={() => { }}
                      config={{
                        height: 400,
                      }}
                    />
                  </div>
                </div>
                <div className="d-flex align-items-center mb-3">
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
                  disabled={submitLoading}
                  style={{ width: "100px", fontSize: "13px" }}>
                  {submitLoading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"></span>
                      Saving...
                    </>
                  ) : id ? (
                    "Update"
                  ) : (
                    "Create"
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/terms-and-conditions-masters")}
                  className="btn btn-secondary"
                  style={{ width: "100px", fontSize: "13px" }}>
                  {"Cancel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateTermsAndConditions;
