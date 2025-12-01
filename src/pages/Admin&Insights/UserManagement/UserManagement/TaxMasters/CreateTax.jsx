import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import { saveRecords } from "../../../../services/api.service";
import useFetchById from "../../../../utils/useFetchById";
import Loader from "../../../../components/common/CustomLoader/Loader";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import formatDate from "../../../../utils/DateApiFormat";

const CreateTax = () => {
    const { id } = useParams();
    const { alertState, showAlert, closeAlert } = useCustomAlert();
    const [formData, setFormData] = useState({
        tax_name: "",
        tax_percentage: "",
        value: "",
        effective_date: "",
        is_active: true,
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const [submitLoading, setSubmitLoading] = useState(false);
    const schema = localStorage.getItem("schema");
    const payload = {
        modelName: "tax_masters",
        schema: schema,
        whereCondition: { id: parseInt(id) },
    };

    const {
        data: supplierTypeData,
        loading,
        error,
    } = useFetchById("/getRecords", payload);

    useEffect(() => {
        if (supplierTypeData && Array.isArray(supplierTypeData) && supplierTypeData.length > 0) {
            const branch = supplierTypeData[0]; // Extract the first object from the array
            const formatDate = (dateString) => {
                if (!dateString) return "";
                return dateString.split("T")[0]; // Extract 'YYYY-MM-DD'
            };
            setFormData({
                tax_name: branch.tax_name || "",
                tax_percentage: branch.tax_percentage || "",
                value: branch.value?.toString() || "",
                effective_date: formatDate(branch.effective_date),
                is_active: branch.is_active === "Active", // Convert to boolean
            });
        }
    }, [supplierTypeData]);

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

        if (!formData.tax_name.trim()) {
            newErrors.tax_name = "Tax Name cannot be blank.";
            valid = false;
        }
        if (!formData.tax_percentage.trim()) {
            newErrors.tax_percentage = "Tax Percentage cannot be blank.";
            valid = false;
        }
        // Value (Required & Must be Integer)
        if (!formData.value.trim()) {
            newErrors.value = "Value is required.";
            valid = false;
        } else if (!/^\d+$/.test(formData.value)) {
            newErrors.value = "Value must be an integer.";
            valid = false;
        }

        // Effective Date
        if (!formData.effective_date.trim()) {
            newErrors.effective_date = "Effective Date is required.";
            valid = false;
        }
        if (!valid) {
            setErrors(newErrors);
            return;
        }
        const schema = localStorage.getItem("schema") || "public";
        const userId = localStorage.getItem("userId");
        const organization_id = localStorage.getItem("organizationId");
        const payload = {
            modelName: "tax_masters",
            schema: schema,
            inputData: {
                organization_id: organization_id,
                tax_name: formData.tax_name,
                tax_percentage: formData.tax_percentage,
                value: parseInt(formData.value),
                //multiplier: parseFloat(formData.multiplier),
                effective_date: formData.effective_date,
                is_active: formData.is_active ? "Active" : "Inactive", // Ensure correct values
                created_by: userId,
                updated_by: userId,
            },
        };
        try {
            setSubmitLoading(true);
            let response;
            let action = id ? "updated" : "created"; // Determine action type
            let successMessage = `Tax ${action} successfully!`;
            if (id) {
                payload.id = parseInt(id);
                response = await saveRecords(payload, "/updateRelationalData");
            } else {
                response = await saveRecords(payload, "/updateRelationalData");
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
            setFormData({ tax_name: "", tax_percentage: "", is_active: false });
            navigate("/tax-masters");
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
                                {/* Left Column: Unit Name, Unit Code, Status */}
                                <div className="col-12 col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="tax_name" className="form-label custom-label">
                                            Tax Name <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="tax_name"
                                            placeholder="Enter Tax Name"
                                            className={`form-control font-size-13 ${errors.tax_name ? "is-invalid" : ""}`}
                                            value={formData.tax_name}
                                            onChange={handleChange}
                                        />
                                        {errors.tax_name && (
                                            <div className="invalid-feedback">{errors.tax_name}</div>
                                        )}
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="value" className="form-label custom-label">
                                            Value <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="value"
                                            placeholder="Enter Value"
                                            className={`form-control font-size-13 ${errors.value ? "is-invalid" : ""}`}
                                            value={formData.value}
                                            onChange={handleChange}
                                        />
                                        {errors.value && <div className="invalid-feedback">{errors.value}</div>}
                                    </div>
                                   
                                    <div className="form-check form-switch">
                                        <input
                                            type="checkbox"
                                            name="is_active"
                                            className="form-check-input"
                                            id="is_active"
                                            checked={formData.is_active}
                                            onChange={handleChange}
                                        />
                                        <label htmlFor="is_active" className="form-check-label ms-2">
                                            Status
                                        </label>
                                    </div>
                                </div>

                                {/* Right Column: Description */}
                                <div className="col-12 col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="tax_percentage" className="form-label custom-label">
                                            Tax Percentage <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="tax_percentage"
                                            placeholder="Enter Tax Percentage"
                                            className={`form-control font-size-13 ${errors.tax_percentage ? "is-invalid" : ""}`}
                                            value={formData.tax_percentage}
                                            onChange={handleChange}
                                        />
                                        {errors.tax_percentage && (
                                            <div className="invalid-feedback">{errors.tax_percentage}</div>
                                        )}
                                    </div>
                                     <div className="mb-3">
                                        <label htmlFor="effective_date" className="form-label custom-label">
                                            Effective Date <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="date"
                                            name="effective_date"
                                            className={`form-control font-size-13 ${errors.effective_date ? "is-invalid" : ""}`}
                                            value={formData.effective_date}
                                            onChange={handleChange}
                                        />
                                        {errors.effective_date && <div className="invalid-feedback">{errors.effective_date}</div>}
                                    </div>
                                    {/* <div className="mb-3">
                                        <label htmlFor="multiplier" className="form-label custom-label">
                                            Multiplier <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="multiplier"
                                            placeholder="Enter Multiplier"
                                            className={`form-control font-size-13 ${errors.multiplier ? "is-invalid" : ""}`}
                                            value={formData.multiplier}
                                            onChange={handleChange}
                                        />
                                        {errors.multiplier && <div className="invalid-feedback">{errors.multiplier}</div>}
                                    </div> */}
                                </div>
                            </div>

                            {/* Buttons */}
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
                                    onClick={() => navigate("/tax-masters")}
                                    className="btn btn-secondary"
                                    style={{ width: "100px", fontSize: "13px" }}>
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

export default CreateTax;
