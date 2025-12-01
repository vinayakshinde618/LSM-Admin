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

const CreateCity = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    city_name: "",
    pin_code: "",
    state_id: null,
    country_id: null,
    is_active: true,
  });
  const [errors, setErrors] = useState({});
  const [countrySelect, setcountrySelect] = useState("");
  const [countryOptions, setcountryOptions] = useState([]);
  const [stateSelect, setstateSelect] = useState("");
  const [stateOptions, setstateOptions] = useState([]);
  const [submitLoading, setSubmitLoading] = useState(false);
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "city_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
    include: [
      {
        model: "state_masters",
        as: "state",
        where: {
          is_active: "Active",
        },
      },
      {
        model: "country_masters",
        as: "country",
        where: {
          is_active: "Active",
        },
      },
      {
        model: "user_masters",
        as: "createdBy",
        where: {
          is_active: "Active",
        },
      },
      {
        model: "user_masters",
        as: "updatedBy",
        where: {
          is_active: "Active",
        },
      },
    ],
  };

  const { data, loading, error } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data?.length > 0) {
      const city = data[0];
      getCountryData(city?.country_id);
      getStateData(city?.country_id, city?.state_id);
      setFormData({
        city_name: city?.city_name || "",
        pin_code: city?.pin_code || "",
        country_id: city?.country_id || null,
        state_id: city?.state_id || null,
        is_active: city?.is_active === "Active",
      });
    }
  }, [data]);

  useEffect(() => {
    getCountryData();
  }, []);

  const getCountryData = async (c_id) => {
    try {
      const schema = localStorage.getItem("schema");
      const payload = {
        modelName: "country_masters",
        whereCondition: {
          is_active: "Active",
        },
        schema: schema,
        include: [
          {
            model: "user_masters",
            as: "createdBy",
            where: {
              is_active: "Active",
            },
          },
          {
            model: "user_masters",
            as: "updatedBy",
            where: {
              is_active: "Active",
            },
          },
        ],
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.country_name,
          value: item?.id,
        }));

        if (id && c_id) {
          const selectedCountry =
            filterdData && filterdData?.find((item) => item?.value == c_id);
          if (selectedCountry) {
            setcountrySelect(selectedCountry);
          } else {
            console.warn(`No country found with id: ${c_id}`);
          }
        }
        setcountryOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getStateData = async (c_id, s_id) => {
    try {
      const schema = localStorage.getItem("schema");
      const payload = {
        modelName: "state_masters",
        schema: schema,
        whereCondition: {
          is_active: "Active",
        },

        include: [
          {
            model: "country_masters",
            as: "country",
            where: {
              is_active: "Active",
            },
          },
          {
            model: "user_masters",
            as: "createdBy",
            where: {
              is_active: "Active",
            },
          },
          {
            model: "user_masters",
            as: "updatedBy",
            where: {
              is_active: "Active",
            },
          },
        ],
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data
          ?.filter((f) => f.country_id == c_id)
          ?.map((item) => ({
            label: item?.state_name,
            value: item?.id,
          }));

        if (id && s_id) {
          const selectedCountry =
            filterdData && filterdData?.find((item) => item?.value == s_id);
          if (selectedCountry) {
            setstateSelect(selectedCountry);
          } else {
            console.warn(`No state found with id: ${s_id}`);
          }
        }
        setstateOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const fieldError = validate("CityCreate", {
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

  const handleCountrySelect = (options) => {
    setstateSelect("");
    setFormData((prev) => ({
      ...prev,
      state_id: null,
    }));

    setcountrySelect(options);

    const selectedValue = options?.value || null;

    const fieldError = validate("CityCreate", {
      country_id: selectedValue,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      country_id: fieldError.country_id || null,
    }));

    setFormData((prev) => ({
      ...prev,
      country_id: selectedValue || null,
    }));

    getStateData(selectedValue, null);
  };

  const handleStateSelect = (options) => {
    setstateSelect(options);

    const selectedValue = options?.value || null;

    const fieldError = validate("CityCreate", {
      state_id: selectedValue,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      state_id: fieldError.state_id || null,
    }));

    setFormData((prev) => ({
      ...prev,
      state_id: selectedValue || null,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate("CityCreate", formData);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    const schema = localStorage.getItem("schema");
    const userId = localStorage.getItem("userId");
    const organization_id = localStorage.getItem("organizationId");
    const payload = {
      modelName: "city_masters",
      schema: schema,
      inputData: {
        organization_id: organization_id,
        country_id: formData?.country_id,
        state_id: formData?.state_id,
        city_name: formData?.city_name,
        pin_code: formData?.pin_code,
        is_active: formData?.is_active ? "Active" : "Inactive",
        created_by: userId,
        updated_by: userId,
      },
    };
    try {
      setSubmitLoading(true);
      let response;
      let action = id ? "updated" : "created";
      let successMessage = `City ${action} successfully!`;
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
      navigate("/city-masters");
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
                      Country <span className="text-danger">*</span>
                    </label>
                    <Select
                      className={`font-size-13 ${
                        errors?.country_id ? "is-invalid" : ""
                      }`}
                      options={countryOptions}
                      value={countrySelect}
                      onChange={(Option) => handleCountrySelect(Option)}
                      placeholder="Select Country"
                      isSearchable
                      isClearable
                      onMenuOpen={() => {}}
                      menuPortalTarget={document.body}
                      styles={{
                        control: (base) => ({
                          ...base,
                          minHeight: "32px",
                          height: "32px",
                          borderRadius: "0.375rem",
                          marginTop: "1px",
                          borderColor: errors?.country_id
                            ? "#dee2e6"
                            : base.borderColor,
                          boxShadow: errors?.country_id
                            ? "0 0 0 0.5px red"
                            : base.boxShadow,
                          "&:hover": {
                            borderColor: errors?.country_id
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
                      {errors?.country_id && (
                        <div className="text-danger">{errors?.country_id}</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      State <span className="text-danger">*</span>
                    </label>
                    <Select
                      className={`font-size-13 ${
                        errors?.state_id ? "is-invalid" : ""
                      }`}
                      options={stateOptions}
                      value={stateSelect}
                      onChange={(Option) => handleStateSelect(Option)}
                      placeholder="Select State"
                      isSearchable
                      isClearable
                      onMenuOpen={() => {}}
                      menuPortalTarget={document.body}
                      styles={{
                        control: (base) => ({
                          ...base,
                          minHeight: "32px",
                          height: "32px",
                          borderRadius: "0.375rem",
                          marginTop: "1px",
                          borderColor: errors?.state_id
                            ? "#dee2e6"
                            : base.borderColor,
                          boxShadow: errors?.state_id
                            ? "0 0 0 0.5px red"
                            : base.boxShadow,
                          "&:hover": {
                            borderColor: errors?.state_id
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
                      {errors?.state_id && (
                        <div className="text-danger">{errors?.state_id}</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="row mb-3 align-items-center">
                  <div className="col-12 col-sm-6">
                    <div className="mb-3">
                      <label
                        htmlFor="city_name"
                        className="form-label custom-label">
                        City <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        name="city_name"
                        placeholder="Enter City"
                        className={`form-control font-size-13 ${
                          errors?.city_name ? "is-invalid" : ""
                        }`}
                        value={formData?.city_name}
                        onChange={handleChange}
                      />
                      <div className="custom-error-message">
                        {errors?.city_name && (
                          <div className="text-danger">{errors?.city_name}</div>
                        )}
                      </div>
                    </div>
                  </div>
                   <div className="col-12 col-sm-6">
                    <div className="mb-3">
                      <label
                        htmlFor="pin_code"
                        className="form-label custom-label">
                        Pincode <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        name="pin_code"
                        placeholder="Enter City"
                        className={`form-control font-size-13 ${
                          errors?.pin_code ? "is-invalid" : ""
                        }`}
                        value={formData?.pin_code}
                        onChange={handleChange}
                      />
                      <div className="custom-error-message">
                        {errors?.pin_code && (
                          <div className="text-danger">{errors?.pin_code}</div>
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
                        checked={formData?.is_active}
                        onChange={handleChange}
                      />
                    </div>
                    <label className="form-label me-2 custom-label">
                      Status
                    </label>
                  </div>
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
                  onClick={() => navigate("/city-masters")}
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

export default CreateCity;
