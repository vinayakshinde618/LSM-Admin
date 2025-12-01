import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import useFetchList from '../../../../utils/useFetchList';
import useFetchById from '../../../../utils/useFetchById';
import { toast } from 'react-toastify';
import { saveRecords } from '../../../../services/api.service';

const CreateOperationMaster = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        operation_type: '',
        operation_name: '',
        is_active: true,
    });
    const [errors, setErrors] = useState({});
    const [operationTypeOptions, setOperationTypeOptions] = useState([]);
    const navigate = useNavigate();

    const payload = {
        modelName: "operation_type_masters",
        schema: "public",
    }
    const { data: operationTypeData } = useFetchList("/getRecords", payload);
    useEffect(() => {
        if (operationTypeData) {
            const options = operationTypeData.map((category) => ({
                value: category.id,
                label: category.operation_type,
            }));
            setOperationTypeOptions(options);
        }
    }, [operationTypeData]);
    const editpagePayload = {
        modelName: "operation_masters",
        schema: "public",
        whereCondition: { id: parseInt(id) }
    };

    const { data: operationsData, loading, error } = useFetchById("/getRecords", editpagePayload);

    useEffect(() => {
        if (operationsData && Array.isArray(operationsData) && operationsData.length > 0) {
            const operation = operationsData[0]; // Extract the first object from the array
            console.log("edit page data",operationsData)
            setFormData({
                operation_type: operation.operation_type_id || "",
                operation_name: operation.operation_name || "",
                is_active: operation.is_active === "Active", 
            });
        }
    }, [operationsData]);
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

        if (!String(formData.operation_type).trim()) {
            newErrors.operation_type = 'Operation Type cannnot be blank.';
            valid = false;
        }
        if (!formData.operation_name.trim()) {
            newErrors.operation_name = 'Operation Name cannnot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }
        const payload = {
            modelName: "operation_masters",
            schema: "public",
            inputData: {
                organization_id: 1,
                operation_type_id: formData.operation_type,
                operation_name: formData.operation_name,
                is_active: formData.is_active ? "Active" : "Inactive", // Ensure correct values
                created_by: 1,
                updated_by: 1,
            },
        };
        try {
            let response;
            let action = id ? "updated" : "created";
            let successMessage = `Operation ${action} successfully!`;

            if (id) {
                payload.id = parseInt(id); // Include id for updates
            }
            response = await saveRecords(payload, "/updaterelationaldata");

            if (response?.code == 0) {
                toast.error(response.message || "Validation error occurred!", { position: "top-right" });
                return;
            }

            toast.success(successMessage, { position: "top-right" });

            setFormData({}); // Reset form data
            navigate("/operation-masters"); // Redirect to listing page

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
                                        <label className='form-label custom-label'>
                                            Operation Type{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${errors.operation_type
                                                    ? 'is-invalid'
                                                    : ''
                                                }`}
                                            options={operationTypeOptions}
                                            value={operationTypeOptions?.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.operation_type
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'operation_type',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Operation Type'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => { }}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.operation_type
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.operation_type
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.operation_type
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.operation_type && (
                                            <div className='invalid-feedback'>
                                                {errors.operation_type}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className='col-12 col-sm-6'>
                                    <div className='mb-3'>
                                        <label
                                            htmlFor='operation_name'
                                            className='form-label custom-label'
                                        >
                                            Operation Name{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='operation_name'
                                            placeholder='Enter Operation Name'
                                            className={`form-control font-size-13 ${errors.operation_name
                                                    ? 'is-invalid'
                                                    : ''
                                                }`}
                                            value={formData.operation_name}
                                            onChange={handleChange}
                                        />
                                        {errors.operation_name && (
                                            <div className='invalid-feedback'>
                                                {errors.operation_name}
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

export default CreateOperationMaster;
