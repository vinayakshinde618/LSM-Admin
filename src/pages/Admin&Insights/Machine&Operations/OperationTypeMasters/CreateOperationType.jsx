import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import { saveRecords } from '../../../../services/api.service';
import { toast } from 'react-toastify';
import useFetchById from '../../../../utils/useFetchById';

const CreateOperationType = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        operation_type: '',
        is_active: true,
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const payload = {
        modelName: "operation_type_masters",
        schema: "public",
        whereCondition: { id: parseInt(id) }
    };
    
    const { data: operationtypeData, loading, error } = useFetchById("/getRecords", payload);

    useEffect(() => {
        if (operationtypeData && Array.isArray(operationtypeData) && operationtypeData.length > 0) {
            const operation = operationtypeData[0]; // Extract the first object from the array
            setFormData({
                operation_type: operation.operation_type || "",
                is_active: operation.is_active === "Active", // Convert to boolean
            });
        }
    }, [operationtypeData]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
        setErrors((prev) => ({
            ...prev,
            [name]: '',
        }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        let newErrors = {};
        let valid = true;

        if (!formData.operation_type.trim()) {
            newErrors.operation_type = 'Operation Type cannot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        const payload = {
            modelName: "operation_type_masters",
            schema: "public",
            inputData: {
                organization_id: 1,
                operation_type: formData.operation_type,
                is_active: formData.is_active ? "Active" : "Inactive", // Ensure correct values
                created_by: 1,
                updated_by: 1,
            },
        };
        try {
            let response;
            let action = id ? "updated" : "created";
            let successMessage = `Operation Type ${action} successfully!`;

            if (id) {
                payload.id = parseInt(id); // Include id for updates
            }
            response = await saveRecords(payload, "/updaterelationaldata");

            console.log("API Response:", response);

            if (response?.code == 0) {
                toast.error(response.message || "Validation error occurred!", { position: "top-right" });
                return;
            }

            toast.success(successMessage, { position: "top-right" });

            setFormData({}); // Reset form data
            navigate("/operation-type-masters"); // Redirect to listing page

        } catch (error) {
            toast.error("Something went wrong. Please try again.", { position: "top-right" });
        }
    };

    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card'>
                    <div className='container p-4'>
                        <p className='text-muted pb-1'>
                            Fields marked with{' '}
                            <span className='text-danger fw-bold'>*</span> are
                            required.
                        </p>
                        <form onSubmit={handleFormSubmit}>
                            <div className='row mb-3 align-items-center'>
                                <div className='col-12 col-sm-6'>
                                    <div className='mb-3'>
                                        <label
                                            htmlFor='role'
                                            className='form-label custom-label'
                                        >
                                            Operation Type{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='operation_type'
                                            placeholder='Enter Operation Type'
                                            className={`form-control font-size-13 ${errors.operation_type
                                                    ? 'is-invalid'
                                                    : ''
                                                }`}
                                            value={formData.operation_type}
                                            onChange={handleChange}
                                        />
                                        {errors.operation_type && (
                                            <div className='invalid-feedback'>
                                                {errors.operation_type}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className='col-12 col-sm-6 d-flex align-items-center'>
                                    <div className='form-check form-switch ms-3'>
                                        <input
                                            type='checkbox'
                                            name='is_active'
                                            className='form-check-input'
                                            id='is_active'
                                            checked={formData.is_active}
                                            onChange={handleChange}
                                        />
                                        <label
                                            htmlFor='is_active'
                                            className='form-check-label ms-2'
                                        >
                                            Status
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className='mt-3'>
                                <button
                                    type='submit'
                                    className='btn btn-primary'
                                    style={{ width: '100px', fontSize: '13px' }}
                                >
                                    {id ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CreateOperationType;
