import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import { getRecords, saveRecords } from "../../../../services/api.service";
import { toast } from "react-toastify";
import useFetchById from "../../../../utils/useFetchById";

const CreateCity = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    city_name: "",
    state_id: null,
    country_id: null,
    is_active: true,
  });
  const [errors, setErrors] = useState({});
  const [countrySelect, setcountrySelect] = useState("");
  const [countryOptions, setcountryOptions] = useState([]);
  const [stateSelect, setstateSelect] = useState("");
  const [stateOptions, setstateOptions] = useState([]);

  const payload = {
    modelName: "city_masters",
    schema: "public",
    whereCondition: { id: parseInt(id) },
    relations: [
      {
        module: "state_masters",
        moduleAs: "state",
      },
      {
        module: "country_masters",
        moduleAs: "country",
      },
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

  const { data, loading, error } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data?.length > 0) {
      const city = data[0];
      getCountryData(city?.country_id);
      getStateData(city?.country_id, city?.state_id);
      setFormData({
        city_name: city?.city_name || "",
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
      const payload = {
        modelName: "country_masters",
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
      const payload = {
        modelName: "state_masters",
        schema: "public",

        relations: [
          {
            module: "country_masters",
            moduleAs: "country",
          },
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
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleCountrySelect = (options) => {
    setstateSelect("");
    setFormData((prev) => ({
      ...prev,
      state_id: null,
    }));
    setcountrySelect(options);
    setFormData((prev) => ({
      ...prev,
      country_id: options?.value || null,
    }));
    setErrors((prev) => ({
      ...prev,
      country_id: "",
    }));
    getStateData(options?.value, null);
  };

  const handleStateSelect = (options) => {
    setstateSelect(options);
    setFormData((prev) => ({
      ...prev,
      state_id: options?.value || null,
    }));
    setErrors((prev) => ({
      ...prev,
      state_id: "",
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};
    let valid = true;

    if (!formData?.country_id) {
      newErrors.country_id = "Country can't be blank.";
      valid = false;
    }

    if (!formData?.state_id) {
      newErrors.state_id = "State can't be blank.";
      valid = false;
    }

    if (!formData?.city_name?.trim()) {
      newErrors.city_name = "City can't be blank.";
      valid = false;
    }

    if (!valid) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      modelName: "city_masters",
      schema: "public",
      inputData: {
        country_id: formData?.country_id,
        state_id: formData?.state_id,
        city_name: formData?.city_name,
        is_active: formData?.is_active ? "Active" : "Inactive",
      },
    };
    try {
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
        toast.error(response?.message || "Validation error occurred!", {
          position: "top-right",
        });
        return;
      }

      toast.success(successMessage, { position: "top-right" });
      navigate("/city-masters");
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
                      styles={{
                        control: (base, country_id) => ({
                          ...base,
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
                      }}
                    />
                    {errors?.country_id && (
                      <div className="invalid-feedback">
                        {errors?.country_id}
                      </div>
                    )}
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
                      styles={{
                        control: (base, state) => ({
                          ...base,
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
                      }}
                    />
                    {errors?.state_id && (
                      <div className="invalid-feedback">{errors?.state_id}</div>
                    )}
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
                      {errors?.city_name && (
                        <div className="invalid-feedback">
                          {errors?.city_name}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="form-check form-switch ms-3">
                  <input
                    type="checkbox"
                    name="is_active"
                    className="form-check-input"
                    id="is_active"
                    checked={formData?.is_active}
                    onChange={handleChange}
                  />
                  <label htmlFor="is_active" className="form-check-label ms-2">
                    Status
                  </label>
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

export default CreateCity;
