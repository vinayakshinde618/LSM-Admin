import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import { toast } from "react-toastify";
import { getRecords, saveRecords } from "../../../../services/api.service";
import useFetchById from "../../../../utils/useFetchById";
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
  const [organizationSelect, setOrganizationSelect] = useState([]);
  const [organizationOptions, setOrganizationOptions] = useState([]);

  const payload = {
    modelName: "user_masters",
    schema: "public",
    whereCondition: { id: parseInt(id) },
    relations: [
      {
        module: "organization_masters",
        moduleAs: "organization",
      },
      {
        module: "role_masters",
        moduleAs: "role",
      },
      {
        module: "branch_masters",
        moduleAs: "branch",
      },
    ],
  };

  const { data, loading, error } = useFetchById("/getUserById", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data?.length > 0) {
      const user = data[0];
      getRoleData(user?.role_id);
      getBrnachData(user?.branch_id);
      getOrganizationData(user?.organization_id);
      setFormData({
        organization_id: user?.organization_id,
        role_id: user?.role_id,
        branch_id: user?.branch_id,
        first_name: user?.first_name,
        last_name: user?.last_name,
        email_id: user?.email_id,
        mobile_number: user?.mobile_number,
        username: user?.username,
        password: user?.password,
        is_active: user?.is_active === "Active",
      });
    }
  }, [data]);

  useEffect(() => {
    getRoleData();
    getBrnachData();
    getOrganizationData();
  }, []);

  const getRoleData = async (r_id) => {
    try {
      const payload = {
        modelName: "role_masters",
        schema: "public",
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
      const payload = {
        modelName: "branch_masters",
        schema: "public",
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

  const getOrganizationData = async (o_id) => {
    try {
      const payload = {
        modelName: "organization_masters",
        schema: "public",
        relations: [
          {
            module: "user_masters",
            moduleAs: "createdBy",
          },
          {
            module: "user_masters",
            moduleAs: "updatedBy",
          },
        ],
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.organization_name,
          value: item?.id,
        }));

        if (id && o_id) {
          const selectedCountry =
            filterdData && filterdData?.find((item) => item?.value == o_id);
          if (selectedCountry) {
            setOrganizationSelect(selectedCountry);
          } else {
            console.warn(`No organization found with id: ${o_id}`);
          }
        }
        setOrganizationOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleRoleSelect = (options) => {
    setRoleSelect(options);
    setFormData((prev) => ({
      ...prev,
      role_id: options?.value || null,
    }));
    setErrors((prev) => ({
      ...prev,
      role_id: "",
    }));
  };

  const handleBranchSelect = (options) => {
    setBranchSelect(options);
    setFormData((prev) => ({
      ...prev,
      branch_id: options?.value || null,
    }));
    setErrors((prev) => ({
      ...prev,
      branch_id: "",
    }));
  };

  const handleOrganizationSelect = (options) => {
    setOrganizationSelect(options);
    setFormData((prev) => ({
      ...prev,
      organization_id: options?.value || null,
    }));
    setErrors((prev) => ({
      ...prev,
      organization_id: "",
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};
    let valid = true;

    if (!formData?.role_id) {
      newErrors.role_id = "Role can't be blank.";
      valid = false;
    }
    if (!formData?.branch_id) {
      newErrors.branch_id = "Branch can't be blank.";
      valid = false;
    }
    if (!formData?.organization_id) {
      newErrors.organization_id = "Organization can't be blank.";
      valid = false;
    }
    if (!formData?.first_name?.trim()) {
      newErrors.first_name = "First Name can't be blank.";
      valid = false;
    }
    if (!formData?.last_name?.trim()) {
      newErrors.last_name = "Last Name can't be blank.";
      valid = false;
    }
    if (!formData?.email_id?.trim()) {
      newErrors.email_id = "E-Mail can't be blank.";
      valid = false;
    }
    if (!formData?.mobile_number?.trim()) {
      newErrors.mobile_number = "Mobile Number can't be blank.";
      valid = false;
    }
    if (!formData?.username?.trim()) {
      newErrors.username = "Username can't be blank.";
      valid = false;
    }
    if (!formData?.password?.trim()) {
      newErrors.password = "Password can't be blank.";
      valid = false;
    }

    if (!valid) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      modelName: "user_masters",
      schema: "public",
      inputData: {
        organization_id: formData?.organization_id,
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
        toast.error(response?.message || "Validation error occurred!", {
          position: "top-right",
        });
        return;
      }

      toast.success(successMessage, { position: "top-right" });
      navigate("/users-masters");
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(
        response?.message || "Something went wrong. Please try again.",
        { position: "top-right" }
      );
    }
  };

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="card">
          <div className="container p-4">
            <p className="text-muted pb-1">
              Fields marked with <span className="text-danger fw-bold">*</span>{" "}
              are required.
            </p>

            <form onSubmit={handleFormSubmit}>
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
                        control: (base, role) => ({
                          ...base,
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
                      }}
                    />
                    {errors?.role_id && (
                      <div className="invalid-feedback">{errors?.role_id}</div>
                    )}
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
                        control: (base, branch) => ({
                          ...base,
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
                      }}
                    />
                    {errors?.branch_id && (
                      <div className="invalid-feedback">
                        {errors?.branch_id}
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Organization <span className="text-danger">*</span>
                    </label>
                    <Select
                      className={`font-size-13 ${
                        errors?.organization_id ? "is-invalid" : ""
                      }`}
                      options={organizationOptions}
                      value={organizationSelect}
                      onChange={(Option) => handleOrganizationSelect(Option)}
                      placeholder="Select Organization"
                      isSearchable
                      isClearable
                      styles={{
                        control: (base, branch) => ({
                          ...base,
                          borderColor: errors?.organization_id
                            ? "#dee2e6"
                            : base.borderColor,
                          boxShadow: errors?.organization_id
                            ? "0 0 0 0.5px red"
                            : base.boxShadow,
                          "&:hover": {
                            borderColor: errors?.organization_id
                              ? "#dee2e6"
                              : base.borderColor,
                          },
                        }),
                      }}
                    />
                    {errors?.organization_id && (
                      <div className="invalid-feedback">
                        {errors?.organization_id}
                      </div>
                    )}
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
                    {errors?.first_name && (
                      <div className="invalid-feedback">
                        {errors?.first_name}
                      </div>
                    )}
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
                    {errors?.last_name && (
                      <div className="invalid-feedback">
                        {errors?.last_name}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column */}
                <div className="col-12 col-sm-6 d-flex flex-column">
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      E-Mail <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="email_id"
                      placeholder="Enter E-Mail"
                      className={`form-control font-size-13 ${
                        errors?.email_id ? "is-invalid" : ""
                      }`}
                      value={formData?.email_id}
                      onChange={handleChange}
                    />
                    {errors?.email_id && (
                      <div className="invalid-feedback">{errors?.email_id}</div>
                    )}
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
                    {errors?.username && (
                      <div className="invalid-feedback">{errors?.username}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Password <span className="text-danger">*</span>
                    </label>
                    <input
                      type="password"
                      name="password"
                      placeholder="Enter Password"
                      className={`form-control font-size-13 ${
                        errors?.password ? "is-invalid" : ""
                      }`}
                      disabled={id ? true : false}
                      value={formData?.password}
                      onChange={handleChange}
                    />
                    {errors?.password && (
                      <div className="invalid-feedback">{errors?.password}</div>
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Mobile Number <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="mobile_number"
                      placeholder="Enter Mobile Number"
                      className={`form-control font-size-13 ${
                        errors?.mobile_number ? "is-invalid" : ""
                      }`}
                      value={formData?.mobile_number}
                      onChange={handleChange}
                    />
                    {errors?.mobile_number && (
                      <div className="invalid-feedback">
                        {errors?.mobile_number}
                      </div>
                    )}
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
              </div>
              <div className="mt-3">
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100px", fontSize: "13px" }}>
                  {id ? "Update" : "Create"}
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
