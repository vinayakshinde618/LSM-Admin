import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import { getRecords, saveRecords } from "../../../../services/api.service";
import { toast } from "react-toastify";
import useFetchById from "../../../../utils/useFetchById";

const CreateState = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    state_name: "",
    country_id: null,
    is_active: true,
  });
  const [errors, setErrors] = useState({});
  const [countrySelect, setcountrySelect] = useState("");
  const [countryOptions, setcountryOptions] = useState([]);

  const payload = {
    modelName: "state_masters",
    schema: "public",
    whereCondition: { id: parseInt(id) },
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

  const { data, loading, error } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data?.length > 0) {
      const state = data[0];
      getCountryData(state?.country_id);
      setFormData({
        state_name: state?.state_name || "",
        country_id: state?.country_id || null,
        is_active: state?.is_active === "Active",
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
    setcountrySelect(options);
    setFormData((prev) => ({
      ...prev,
      country_id: options?.value || null,
    }));
    setErrors((prev) => ({
      ...prev,
      country_id: "",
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

    if (!formData?.state_name?.trim()) {
      newErrors.state_name = "State can't be blank.";
      valid = false;
    }

    if (!valid) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      modelName: "state_masters",
      schema: "public",
      inputData: {
        country_id: formData?.country_id,
        state_name: formData?.state_name,
        is_active: formData?.is_active ? "Active" : "Inactive",
      },
    };

    try {
      let response;
      let action = id ? "updated" : "created";
      let successMessage = `State ${action} successfully!`;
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
      navigate("/state-masters");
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
                    <label htmlFor="state" className="form-label custom-label">
                      State <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="state_name"
                      placeholder="Enter State"
                      className={`form-control font-size-13 ${
                        errors?.state_name ? "is-invalid" : ""
                      }`}
                      value={formData?.state_name}
                      onChange={handleChange}
                    />
                    {errors?.state_name && (
                      <div className="invalid-feedback">
                        {errors?.state_name}
                      </div>
                    )}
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

export default CreateState;
