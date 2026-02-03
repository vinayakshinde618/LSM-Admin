import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import { getRecords, saveRecords } from "../../../../services/api.service";
import useFetchById from "../../../../utils/useFetchById";
import Loader from "../../../../components/common/CustomLoader/Loader";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import { validate } from "../../../../components/Valadations/Validate";

const CreateFloor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    floor_name: "",
    capacity: "",
    branch_id: null,
    is_active: true,
  });
  const [errors, setErrors] = useState({});
  const [branchSelect, setBranchSelect] = useState("");
  const [branchOptions, setBranchOptions] = useState([]);
  const [submitLoading, setSubmitLoading] = useState(false);
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "floor_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
    include: [
      {
        model: "branch_masters",
        as: "branch_masters",
        where: {
          is_active: true,
        },
      }
    ],
  };

  const { data, loading, error } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data?.length > 0) {
      const floor = data[0];
      getBranchData(floor?.branch_id);
      setFormData({
        floor_name: floor?.floor_name || "",
        capacity: floor?.capacity || "",
        branch_id: floor?.branch_id || null,
        is_active: floor?.is_active,
      });
    }
  }, [data]);

  useEffect(() => {
    getBranchData();
  }, []);

  const getBranchData = async (b_id) => {
    try {
      const schema = localStorage.getItem("schema");
      const payload = {
        modelName: "branch_masters",
        whereCondition: {
          is_active: true,
        },
        schema: schema
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.branch_name,
          value: item?.id,
        }));

        if (id && b_id) {
          const selectedBranch =
            filterdData && filterdData?.find((item) => item?.value == b_id);
          if (selectedBranch) {
            setBranchSelect(selectedBranch);
          } else {
            console.warn(`No branch found with id: ${b_id}`);
          }
        }
        setBranchOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching branch data:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const fieldError = validate("FloorCreate", {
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

  const handleBranchSelect = (options) => {
    setBranchSelect(options);

    const selectedValue = options?.value || null;

    const fieldError = validate("FloorCreate", {
      branch_id: selectedValue,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      branch_id: fieldError.branch_id || null,
    }));

    setFormData((prev) => ({
      ...prev,
      branch_id: selectedValue || null,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate("FloorCreate", formData);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    const schema = localStorage.getItem("schema");
    const userId = localStorage.getItem("userId");
    const tenantId = localStorage.getItem("tenantId");
    const organization_id = localStorage.getItem("organizationId");
    const payload = {
      modelName: "floor_masters",
      schema: schema,
      inputData: {
        organization_id: organization_id,
        branch_id: formData?.branch_id,
        floor_name: formData?.floor_name,
        capacity: parseInt(formData?.capacity),
        is_active: formData?.is_active,
        tenant_id: tenantId,
        created_by: userId,
        updated_by: userId,
      },
    };

    try {
      setSubmitLoading(true);
      let response;
      let action = id ? "updated" : "created";
      let successMessage = `Floor ${action} successfully!`;
      if (id) {
        payload.id = parseInt(id);
        response = await saveRecords(payload, "/updaterelationaldata");
      } else {
        response = await saveRecords(payload, "/updaterelationaldata");
      }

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

      setSubmitLoading(false);
      await showAlert({
        title: "Success",
        message: successMessage,
        icon: "success",
        confirmText: "",
        cancelText: "",
      });
      navigate("/floor-masters");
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
              <div className="row mb-3 align-items-center">
                <div className="col-12 col-sm-6">
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Branch <span className="text-danger">*</span>
                    </label>
                    <Select
                      className={`font-size-13 ${errors?.branch_id ? "is-invalid" : ""
                        }`}
                      options={branchOptions}
                      value={branchSelect}
                      onChange={(Option) => handleBranchSelect(Option)}
                      placeholder="Select Branch"
                      isSearchable
                      isClearable
                      menuPortalTarget={document.body}
                      styles={{
                        control: (base) => ({
                          ...base,
                          minHeight: "32px",
                          height: "32px",
                          borderRadius: "0.375rem",
                          marginTop: "1px",
                          borderColor: errors?.branch_id
                            ? "#dee2e6"
                            : base.borderColor,
                          boxShadow: errors?.branch_id
                            ? "0 0 0 0.5px red"
                            : base.boxShadow,
                          "&:hover": {
                            borderColor: errors?.branch_id
                              ? "#dee2e6"
                              : base.borderColor,
                          },
                        }),
                        valueContainer: (base) => ({
                          ...base,
                          height: "32px",
                          display: "flex",
                          alignItems: "center",
                        }),
                        indicatorsContainer: (base) => ({
                          ...base,
                          height: "32px",
                          display: "flex",
                          alignItems: "center",
                        }),
                      }}
                    />
                    <div className="custom-error-message">
                      {errors?.branch_id && (
                        <div className="text-danger">{errors?.branch_id}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="row mb-3 align-items-center">
                <div className="col-12 col-sm-6">
                  <div className="mb-3">
                    <label htmlFor="floor_name" className="form-label custom-label">
                      Floor Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="floor_name"
                      placeholder="Enter Floor Name"
                      className={`form-control font-size-13 ${errors?.floor_name ? "is-invalid" : ""
                        }`}
                      value={formData?.floor_name}
                      onChange={handleChange}
                    />
                    <div className="custom-error-message">
                      {errors?.floor_name && (
                        <div className="text-danger">{errors?.floor_name}</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <div className="mb-3">
                    <label htmlFor="capacity" className="form-label custom-label">
                      Capacity <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      name="capacity"
                      placeholder="Enter Capacity"
                      className={`form-control font-size-13 ${errors?.capacity ? "is-invalid" : ""
                        }`}
                      value={formData?.capacity}
                      onChange={handleChange}
                    />
                    <div className="custom-error-message">
                      {errors?.capacity && (
                        <div className="text-danger">{errors?.capacity}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="row mb-3 align-items-center">
                <div className="col-12 col-sm-6 d-flex align-items-center">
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
                  onClick={() => navigate("/floor-masters")}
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

export default CreateFloor;