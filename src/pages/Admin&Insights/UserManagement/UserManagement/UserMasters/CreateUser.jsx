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
const CreateUser = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    organization_id: null,
    role_id: null,
    branch_id: null,
    first_name: "",
    last_name: "",
    email_id: "",
    mobile_number: "",
    username: "",
    password: "",
    is_active: true,
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const [roleSelect, setRoleSelect] = useState([]);
  const [roleOptions, setRoleOptions] = useState([]);
  const [branchSelect, setBranchSelect] = useState([]);
  const [branchOptions, setBranchOptions] = useState([]);
  const [submitLoading, setSubmitLoading] = useState(false);
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "user_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
    include: [
      {
        model: "organization_masters",
        as: "organization",
        where: {
          is_active: "Active",
        },
      },
      {
        model: "role_masters",
        as: "role",
        where: {
          is_active: "Active",
        },
      },
      {
        model: "branch_masters",
        as: "branch",
        where: {
          is_active: "Active",
        },
      },
    ],
  };

  const { data, loading, error } = useFetchById("/getUserById", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data?.length > 0) {
      const user = data[0];
      getRoleData(user?.role_id);
      getBrnachData(user?.branch_id);
      setFormData({
        organization_id: user?.organization_id,
        role_id: user?.role_id,
        branch_id: user?.branch_id,
        first_name: user?.first_name,
        last_name: user?.last_name,
        email_id: user?.email_id,
        mobile_number: user?.mobile_number,
        username: user?.username,
        password: "",
        is_active: user?.is_active === "Active",
      });
    }
  }, [data]);

  useEffect(() => {
    getRoleData();
    getBrnachData();
  }, []);

  const getRoleData = async (r_id) => {
    try {
      const schema = localStorage.getItem("schema");
      const payload = {
        modelName: "role_masters",
        schema: schema,
        whereCondition: {
          is_active: "Active",
        },
      };

      const responseData = await getRecords(payload, "/listRole");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.role_name,
          value: item?.id,
        }));

        if (id && r_id) {
          const selectedCountry =
            filterdData && filterdData?.find((item) => item?.value == r_id);
          if (selectedCountry) {
            setRoleSelect(selectedCountry);
          } else {
            console.warn(`No role found with id: ${r_id}`);
          }
        }
        setRoleOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getBrnachData = async (b_id) => {
    try {
      const schema = localStorage.getItem("schema");
      const payload = {
        modelName: "branch_masters",
        schema: schema,
        whereCondition: {
          is_active: "Active",
        },
      };

      const responseData = await getRecords(payload, "/listBranch");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.branch_name,
          value: item?.id,
        }));

        if (id && b_id) {
          const selectedCountry =
            filterdData && filterdData?.find((item) => item?.value == b_id);
          if (selectedCountry) {
            setBranchSelect(selectedCountry);
          } else {
            console.warn(`No brnach found with id: ${b_id}`);
          }
        }
        setBranchOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const fieldError = validate("UserCreate", {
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

  const handleRoleSelect = (options) => {
    setRoleSelect(options);

    const selectedValue = options?.value || null;

    const fieldError = validate("UserCreate", {
      role_id: selectedValue,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      role_id: fieldError.role_id || null,
    }));

    setFormData((prev) => ({
      ...prev,
      role_id: selectedValue,
    }));
  };

  const handleBranchSelect = (options) => {
    setBranchSelect(options);

    const selectedValue = options?.value || null;

    const fieldError = validate("UserCreate", {
      branch_id: selectedValue,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      branch_id: fieldError.branch_id || null,
    }));

    setFormData((prev) => ({
      ...prev,
      branch_id: options?.value || null,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate("UserCreate", formData);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);

      return;
    }

    setErrors({});

    const schema = localStorage.getItem("schema");
    const organization_id = localStorage.getItem("organizationId");

    const payload = {
      modelName: "user_masters",
      schema: schema,
      inputData: {
        organization_id: organization_id,
        role_id: formData?.role_id,
        branch_id: formData?.branch_id,
        first_name: formData?.first_name,
        last_name: formData?.last_name,
        email_id: formData?.email_id,
        mobile_number: formData?.mobile_number,
        username: formData?.username,
        password: formData?.password,
        is_active: formData?.is_active ? "Active" : "Inactive",
      },
    };
    try {
      setSubmitLoading(true);
      let response;
      let action = id ? "updated" : "created";
      let successMessage = `User ${action} successfully!`;
      if (id) {
        payload.id = parseInt(id);
        response = await saveRecords(payload, "/createUser");
      } else {
        response = await saveRecords(payload, "/createUser");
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
      navigate("/user-masters");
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
              <div className="row g-3 align-items-start">
                {/* Left Column */}
                <div className="col-12 col-sm-6 d-flex flex-column">
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Role <span className="text-danger">*</span>
                    </label>
                    <Select
                      className={`font-size-13 ${
                        errors?.role_id ? "is-invalid" : ""
                      }`}
                      options={roleOptions}
                      value={roleSelect}
                      onChange={(Option) => handleRoleSelect(Option)}
                      placeholder="Select Role"
                      isSearchable
                      isClearable
                      styles={{
                        control: (base) => ({
                          ...base,
                          minHeight: "32px",
                          height: "32px",
                          borderRadius: "0.375rem",
                          marginTop: "1px",
                          borderColor: errors?.role_id
                            ? "#dee2e6"
                            : base.borderColor,
                          boxShadow: errors?.role_id
                            ? "0 0 0 0.5px red"
                            : base.boxShadow,
                          "&:hover": {
                            borderColor: errors?.role_id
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
                      {errors?.role_id && (
                        <div className="text-danger">{errors?.role_id}</div>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Branch <span className="text-danger">*</span>
                    </label>
                    <Select
                      className={`font-size-13 ${
                        errors?.branch_id ? "is-invalid" : ""
                      }`}
                      options={branchOptions}
                      value={branchSelect}
                      onChange={(Option) => handleBranchSelect(Option)}
                      placeholder="Select Branch"
                      isSearchable
                      isClearable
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

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      First Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="first_name"
                      placeholder="Enter First Name"
                      className={`form-control font-size-13 ${
                        errors?.first_name ? "is-invalid" : ""
                      }`}
                      value={formData?.first_name}
                      onChange={handleChange}
                    />
                    <div className="custom-error-message">
                      {errors?.first_name && (
                        <div className="text-danger">{errors?.first_name}</div>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Last Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="last_name"
                      placeholder="Enter Last Name"
                      className={`form-control font-size-13 ${
                        errors?.last_name ? "is-invalid" : ""
                      }`}
                      value={formData?.last_name}
                      onChange={handleChange}
                    />
                    <div className="custom-error-message">
                      {errors?.last_name && (
                        <div className="text-danger">{errors?.last_name}</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="col-12 col-sm-6 d-flex flex-column">
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Email <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="email_id"
                      placeholder="Enter Email"
                      className={`form-control font-size-13 ${
                        errors?.email_id ? "is-invalid" : ""
                      }`}
                      value={formData?.email_id}
                      onChange={handleChange}
                    />
                    <div className="custom-error-message">
                      {errors?.email_id && (
                        <div className="text-danger">{errors?.email_id}</div>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Username <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="username"
                      placeholder="Enter Username"
                      className={`form-control font-size-13 ${
                        errors?.username ? "is-invalid" : ""
                      }`}
                      value={formData?.username}
                      onChange={handleChange}
                    />
                    <div className="custom-error-message">
                      {errors?.username && (
                        <div className="text-danger">{errors?.username}</div>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Password {/* Password <span className="text-danger">*</span> */}
                    </label>
                    <input
                      type="password"
                      name="password"
                      placeholder="Enter Password"
                      className={`form-control font-size-13 ${
                        errors?.password ? "is-invalid" : ""
                      }`}
                      //disabled={id ? true : false}
                      value={formData?.password}
                      onChange={handleChange}
                    />
                    {/* <div className="custom-error-message">
                      {errors?.password && (
                        <div className="text-danger">{errors?.password}</div>
                      )}
                    </div> */}
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Mobile Number <span className="text-danger">*</span>
                    </label>
                    <input
                      type="tel"
                      name="mobile_number"
                      placeholder="Enter Mobile Number"
                      className={`form-control font-size-13 ${
                        errors?.mobile_number ? "is-invalid" : ""
                      }`}
                      value={formData?.mobile_number}
                      onChange={handleChange}
                      inputMode="numeric"
                    />
                    <div className="custom-error-message">
                      {errors?.mobile_number && (
                        <div className="text-danger">
                          {errors?.mobile_number}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-3 d-flex align-items-center">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    name="is_active"
                    type="checkbox"
                    checked={formData?.is_active}
                    onChange={handleChange}
                  />
                </div>
                <label className="form-label me-2 custom-label">Status</label>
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
                  onClick={() => navigate("/user-masters")}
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

export default CreateUser;
