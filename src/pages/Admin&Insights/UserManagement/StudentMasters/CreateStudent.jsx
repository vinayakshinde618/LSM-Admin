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

const CreateStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const schema = localStorage.getItem("schema");

  const [formData, setFormData] = useState({
    branch_id: null,
    floor_id: null,
    student_code: null,
    full_name: null,
    mobile_number: null,
    email_id: null,
    dob: null,
    gender: null,
    address: null,
    photo: null,
    id_proof: null,
    joining_date: null,
    status: 1,
    is_active: true,
  });

  const [errors, setErrors] = useState({});
  const [submitLoading, setSubmitLoading] = useState(false);

  // Dropdown States
  const [branchOptions, setBranchOptions] = useState([]);
  const [branchSelect, setBranchSelect] = useState(null);

  const [floorOptions, setFloorOptions] = useState([]);
  const [floorSelect, setFloorSelect] = useState(null);

  const genderOptions = [
    { label: "Male", value: "Male" },
    { label: "Female", value: "Female" },
    { label: "Other", value: "Other" },
  ];

  const statusOptions = [
    { label: "Active", value: 1 },
    { label: "Expired", value: 2 },
    { label: "Blocked", value: 3 },
  ];

  const { alertState, showAlert, closeAlert } = useCustomAlert();

  // Fetch Existing Student
  const payload = {
    modelName: "student_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const { data, loading } = useFetchById("/getRecords", payload);

  useEffect(() => {
    fetchBranches();
    fetchFloors();
  }, []);

  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const s = data[0];

      setFormData({
        tenant_id: s.tenant_id,
        branch_id: s.branch_id,
        floor_id: s.floor_id,
        student_code: s.student_code,
        full_name: s.full_name,
        mobile_number: s.mobile_number,
        email_id: s.email_id,
        dob: s.dob,
        gender: s.gender,
        address: s.address,
        photo: s.photo,
        id_proof: s.id_proof,
        joining_date: s.joining_date?.split("T")[0],
        status: s.status,
        is_active: s.is_active === true,
      });

      // Set selects
      setBranchSelect(
        branchOptions.find((x) => x.value === s.branch_id) || null
      );
      setFloorSelect(floorOptions.find((x) => x.value === s.floor_id) || null);
    }
  }, [data, branchOptions, floorOptions]);

  // Fetch branch list
  const fetchBranches = async () => {
    const payload = {
      modelName: "branch_masters",
      schema: schema,
      whereCondition: { is_active: true },
    };

    const res = await getRecords(payload, "/getRecords");
    if (res?.data) {
      const list = res.data.map((b) => ({ label: b.branch_name, value: b.id }));
      setBranchOptions(list);
    }
  };

  // Fetch floor list
  const fetchFloors = async () => {
    const payload = {
      modelName: "floor_masters",
      schema: schema,
      whereCondition: { is_active: true },
    };

    const res = await getRecords(payload, "/getRecords");
    if (res?.data) {
      const list = res.data.map((f) => ({ label: f.floor_name, value: f.id }));
      setFloorOptions(list);
    }
  };

  // Input Change
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    let finalValue = value;

    if (type === "checkbox") finalValue = checked;
    if (type === "file") finalValue = files[0];

    const fieldError = validate("StudentCreate", { [name]: finalValue });

    setErrors((prev) => ({ ...prev, [name]: fieldError[name] || null }));

    setFormData((prev) => ({ ...prev, [name]: finalValue }));
  };

  // Select Change
  const handleSelect = (key, option) => {
    const val = option?.value || null;

    const fieldError = validate("StudentCreate", { [key]: val });
    setErrors((prev) => ({ ...prev, [key]: fieldError[key] || null }));

    setFormData((prev) => ({ ...prev, [key]: val }));

    if (key === "branch_id") setBranchSelect(option);
    if (key === "floor_id") setFloorSelect(option);
  };

  // Submit
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate("StudentCreate", formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    const tenantId = localStorage.getItem("tenantId");

    const payload = {
      modelName: "student_masters",
      schema: schema,
      inputData: {
        ...formData,
        tenant_id: tenantId
      },
    };

    if (id) payload.id = parseInt(id);

    try {
      setSubmitLoading(true);

      const response = await saveRecords(payload, "/updaterelationaldata");

      if (response?.code === 0) {
        setSubmitLoading(false);
        await showAlert({
          title: "Error",
          message: response?.message || "Validation error!",
          icon: "error",
          confirmText: "OK",
        });
        return;
      }

      await showAlert({
        title: "Success",
        message: id ? "Student updated!" : "Student created!",
        icon: "success",
      });

      navigate("/student-masters");
    } catch (err) {
      console.error("FORM ERROR", err);
      await showAlert({
        title: "Error",
        message: "Something went wrong!",
        icon: "error",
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
              Fields marked with <span className="text-danger fw-bold">*</span> are required.
            </p>

            <form onSubmit={handleFormSubmit}>
              {(submitLoading || loading) && (
                <Loader color="blue" size={60} blur={true} />
              )}

              <div className="row g-3 align-items-start">

                {/* LEFT COLUMN */}
                <div className="col-12 col-sm-6">

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Branch <span className="text-danger">*</span>
                    </label>
                    <Select
                      options={branchOptions}
                      value={branchSelect}
                      onChange={(opt) => handleSelect("branch_id", opt)}
                      placeholder="Select Branch"
                      isSearchable
                    />
                    {errors.branch_id && (
                      <div className="text-danger">{errors.branch_id}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Floor <span className="text-danger">*</span>
                    </label>
                    <Select
                      options={floorOptions}
                      value={floorSelect}
                      onChange={(opt) => handleSelect("floor_id", opt)}
                      placeholder="Select Floor"
                      isSearchable
                    />
                    {errors.floor_id && (
                      <div className="text-danger">{errors.floor_id}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Student Code <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="student_code"
                      className="form-control font-size-13"
                      value={formData.student_code}
                      onChange={handleChange}
                      placeholder="Enter Student Code"
                    />
                    {errors.student_code && (
                      <div className="text-danger">{errors.student_code}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Full Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      className="form-control font-size-13"
                      value={formData.full_name}
                      onChange={handleChange}
                      placeholder="Enter Full Name"
                    />
                    {errors.full_name && (
                      <div className="text-danger">{errors.full_name}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Mobile Number <span className="text-danger">*</span>
                    </label>
                    <input
                      type="tel"
                      name="mobile_number"
                      className="form-control font-size-13"
                      value={formData.mobile_number}
                      onChange={handleChange}
                      placeholder="Enter Mobile Number"
                    />
                    {errors.mobile_number && (
                      <div className="text-danger">{errors.mobile_number}</div>
                    )}
                  </div>


                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Email <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="email_id"
                      className="form-control font-size-13"
                      value={formData.email_id}
                      onChange={handleChange}
                      placeholder="Enter Email"
                    />
                    {errors.email_id && (
                      <div className="text-danger">{errors.email_id}</div>
                    )}
                  </div>

                  {/* Status */}
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Status <span className="text-danger">*</span>
                    </label>
                    <Select
                      options={statusOptions}
                      value={statusOptions.find((x) => x.value === formData.status)}
                      onChange={(opt) => handleSelect("status", opt)}
                    />
                    {errors.status && (
                      <div className="text-danger">{errors.status}</div>
                    )}
                  </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="col-12 col-sm-6">

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Gender <span className="text-danger">*</span>
                    </label>
                    <Select
                      options={genderOptions}
                      value={genderOptions.find((x) => x.value === formData.gender)}
                      onChange={(opt) => handleSelect("gender", opt)}
                      placeholder="Select Gender"
                    />
                    {errors.gender && (
                      <div className="text-danger">{errors.gender}</div>
                    )}
                  </div>



                  <div className="mb-3">
                    <label className="form-label custom-label">DOB</label>
                    <input
                      type="date"
                      name="dob"
                      className="form-control font-size-13"
                      value={formData.dob}
                      onChange={handleChange}
                    />
                  </div>


                  <div className="mb-3">
                    <label className="form-label custom-label">Joining Date</label>
                    <input
                      type="date"
                      name="joining_date"
                      className="form-control font-size-13"
                      value={formData.joining_date}
                      onChange={handleChange}
                    />
                  </div>


                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Photo
                    </label>
                    <input
                      type="file"
                      name="photo"
                      accept="image/*"
                      className="form-control font-size-13"
                      onChange={handleChange}
                    />
                  </div>



                  <div className="mb-3">
                    <label className="form-label custom-label">
                      ID Proof
                    </label>
                    <input
                      type="file"
                      name="id_proof"
                      accept="image/*,application/pdf"
                      className="form-control font-size-13"
                      onChange={handleChange}
                    />
                  </div>



                  <div className="mb-3">
                    <label className="form-label custom-label">Address</label>
                    <textarea
                      name="address"
                      className="form-control font-size-13"
                      rows={2}
                      value={formData.address}
                      onChange={handleChange}
                    />
                  </div>

                </div>
              </div>

              {/* Active Switch */}
              <div className="mb-3 mt-3 d-flex align-items-center">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    name="is_active"
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={handleChange}
                  />
                </div>
                <label className="form-label ms-2 custom-label">Active</label>
              </div>

              {/* Buttons */}
              <div className="mt-3 d-flex gap-3">
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100px", fontSize: "13px" }}
                  disabled={submitLoading}
                >
                  {submitLoading ? "Saving..." : id ? "Update" : "Create"}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/student-masters")}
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

export default CreateStudent;
