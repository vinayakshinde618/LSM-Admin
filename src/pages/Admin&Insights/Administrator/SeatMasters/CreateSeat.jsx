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

const CreateSeat = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    seat_number: "",
    seat_type: "",
    branch_id: null,
    floor_id: null,
    is_active: true,
  });
  const [errors, setErrors] = useState({});
  const [branchSelect, setBranchSelect] = useState("");
  const [branchOptions, setBranchOptions] = useState([]);
  const [floorSelect, setFloorSelect] = useState("");
  const [floorOptions, setFloorOptions] = useState([]);
  const [seatTypeSelect, setSeatTypeSelect] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const schema = localStorage.getItem("schema");

  const seatTypeOptions = [
    { label: "Reserved", value: "Reserved" },
    { label: "General", value: "General" },
  ];

  const payload = {
    modelName: "seat_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
    include: [
      {
        model: "branch_masters",
        as: "branch_masters",
        where: {
          is_active: true,
        },
      },
      {
        model: "floor_masters",
        as: "floor_masters",
        where: {
          is_active: true,
        },
      }
    ],
  };

  const { data, loading, error } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data?.length > 0) {
      const seat = data[0];
      getBranchData(seat?.branch_id);
      getFloorData(seat?.branch_id, seat?.floor_id);

      const selectedSeatType = seatTypeOptions.find(
        (option) => option.value === seat?.seat_type
      );

      setFormData({
        seat_number: seat?.seat_number || "",
        seat_type: seat?.seat_type || "",
        branch_id: seat?.branch_id || null,
        floor_id: seat?.floor_id || null,
        is_active: seat?.is_active,
      });

      if (selectedSeatType) {
        setSeatTypeSelect(selectedSeatType);
      }
    }
  }, [data]);

  useEffect(() => {
    getBranchData();
  }, []);
  useEffect(() => {
    if (branchSelect) {
      getFloorData(branchSelect?.value);
    }
  }, [branchSelect]);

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

  const getFloorData = async (b_id, f_id) => {
    try {
      const schema = localStorage.getItem("schema");
      const payload = {
        modelName: "floor_masters",
        whereCondition: {
          is_active: true,
          branch_id: b_id
        },
        schema: schema
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.floor_name,
          value: item?.id,
        }));

        if (id && f_id) {
          const selectedFloor =
            filterdData && filterdData?.find((item) => item?.value == f_id);
          if (selectedFloor) {
            setFloorSelect(selectedFloor);
          } else {
            console.warn(`No floor found with id: ${f_id}`);
          }
        }
        setFloorOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching floor data:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const fieldError = validate("SeatCreate", {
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

    const fieldError = validate("SeatCreate", {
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

  const handleFloorSelect = (options) => {
    setFloorSelect(options);

    const selectedValue = options?.value || null;

    const fieldError = validate("SeatCreate", {
      floor_id: selectedValue,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      floor_id: fieldError.floor_id || null,
    }));

    setFormData((prev) => ({
      ...prev,
      floor_id: selectedValue || null,
    }));
  };

  const handleSeatTypeSelect = (options) => {
    setSeatTypeSelect(options);

    const selectedValue = options?.value || null;

    const fieldError = validate("SeatCreate", {
      seat_type: selectedValue,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      seat_type: fieldError.seat_type || null,
    }));

    setFormData((prev) => ({
      ...prev,
      seat_type: selectedValue || null,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate("SeatCreate", formData);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    const schema = localStorage.getItem("schema");
    const userId = localStorage.getItem("userId");
    const tenantId = localStorage.getItem("tenantId");
    const payload = {
      modelName: "seat_masters",
      schema: schema,
      inputData: {
        branch_id: formData?.branch_id,
        floor_id: formData?.floor_id,
        seat_number: formData?.seat_number,
        seat_type: formData?.seat_type,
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
      let successMessage = `Seat ${action} successfully!`;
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
      navigate("/seat-masters");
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
                    <label className="form-label custom-label">
                      Floor <span className="text-danger">*</span>
                    </label>
                    <Select
                      className={`font-size-13 ${errors?.floor_id ? "is-invalid" : ""
                        }`}
                      options={floorOptions}
                      value={floorSelect}
                      onChange={(Option) => handleFloorSelect(Option)}
                      placeholder="Select Floor"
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
                          borderColor: errors?.floor_id
                            ? "#dee2e6"
                            : base.borderColor,
                          boxShadow: errors?.floor_id
                            ? "0 0 0 0.5px red"
                            : base.boxShadow,
                          "&:hover": {
                            borderColor: errors?.floor_id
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
                      {errors?.floor_id && (
                        <div className="text-danger">{errors?.floor_id}</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <div className="mb-3">
                    <label htmlFor="seat_number" className="form-label custom-label">
                      Seat Number <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="seat_number"
                      placeholder="Enter Seat Number"
                      className={`form-control font-size-13 ${errors?.seat_number ? "is-invalid" : ""
                        }`}
                      value={formData?.seat_number}
                      onChange={handleChange}
                    />
                    <div className="custom-error-message">
                      {errors?.seat_number && (
                        <div className="text-danger">{errors?.seat_number}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="row mb-3 align-items-center">
                <div className="col-12 col-sm-6">
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Seat Type <span className="text-danger">*</span>
                    </label>
                    <Select
                      className={`font-size-13 ${errors?.seat_type ? "is-invalid" : ""
                        }`}
                      options={seatTypeOptions}
                      value={seatTypeSelect}
                      onChange={(Option) => handleSeatTypeSelect(Option)}
                      placeholder="Select Seat Type"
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
                          borderColor: errors?.seat_type
                            ? "#dee2e6"
                            : base.borderColor,
                          boxShadow: errors?.seat_type
                            ? "0 0 0 0.5px red"
                            : base.boxShadow,
                          "&:hover": {
                            borderColor: errors?.seat_type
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
                      {errors?.seat_type && (
                        <div className="text-danger">{errors?.seat_type}</div>
                      )}
                    </div>
                  </div>
                </div>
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
                  onClick={() => navigate("/seat-masters")}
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

export default CreateSeat;