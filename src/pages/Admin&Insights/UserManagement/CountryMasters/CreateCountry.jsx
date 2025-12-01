import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import { saveRecords } from "../../../../services/api.service";
import { toast } from "react-toastify";
import useFetchById from "../../../../utils/useFetchById";

const CreateCountry = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    country_name: "",
    is_active: true,
  });
  const [errors, setErrors] = useState({});

  const payload = {
    modelName: "country_masters",
    schema: "public",
    whereCondition: { id: parseInt(id) },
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

  const { data, loading, error } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data?.length > 0) {
      const country = data[0];
      setFormData({
        country_name: country?.country_name || "",
        is_active: country?.is_active === "Active",
      });
    }
  }, [data]);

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

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};
    let valid = true;

    if (!formData.country_name?.trim()) {
      newErrors.country_name = "Country can't be blank.";
      valid = false;
    }

    if (!valid) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      modelName: "country_masters",
      schema: "public",
      inputData: {
        country_name: formData?.country_name,
        is_active: formData?.is_active ? "Active" : "Inactive",
      },
    };

    try {
      let response;
      let action = id ? "updated" : "created";
      let successMessage = `Country ${action} successfully!`;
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
      navigate("/country-masters");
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
                    <label
                      htmlFor="country_name"
                      className="form-label custom-label">
                      Country <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="country_name"
                      placeholder="Enter Country"
                      className={`form-control font-size-13 ${
                        errors?.country_name ? "is-invalid" : ""
                      }`}
                      value={formData?.country_name}
                      onChange={handleChange}
                    />
                    {errors?.country_name && (
                      <div className="invalid-feedback">
                        {errors?.country_name}
                      </div>
                    )}
                  </div>
                </div>
                <div className="col-12 col-sm-6 d-flex align-items-center">
                  <div className="form-check form-switch ms-3">
                    <input
                      type="checkbox"
                      name="is_active"
                      className="form-check-input"
                      checked={formData?.is_active}
                      onChange={handleChange}
                    />
                    <label
                      htmlFor="is_active"
                      className="form-check-label ms-2">
                      Status
                    </label>
                  </div>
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

export default CreateCountry;
