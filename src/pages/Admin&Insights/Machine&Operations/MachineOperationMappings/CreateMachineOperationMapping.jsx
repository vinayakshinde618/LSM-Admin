import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import useFetchList from '../../../../utils/useFetchList';
import { saveRecords } from '../../../../services/api.service';
import { toast } from 'react-toastify';
import useFetchById from '../../../../utils/useFetchById';


const CreateMachineOperationMapping = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        machineName: '',
        operationName: '',
        hourly_rate: '',
        is_active: true,
    });

    const [errors, setErrors] = useState({});
    const [operationOptions, setOperationOptions] = useState([]);
    const [machineOptions, setMachineOptions] = useState([]);
    const navigate = useNavigate();

    const machinePayload = {
        modelName: "machine_masters",
        schema: "public",
    }
    const { data: machinesData } = useFetchList("/getRecords", machinePayload);
    useEffect(() => {
        if (machinesData) {
            const options = machinesData.map((machine) => ({
                value: machine.id,
                label: machine.machine_name,
            }));
            setMachineOptions(options);
        }
    }, [machinesData]);

    const operationPayload = {
        modelName: "operation_masters",
        schema: "public",
    }
    const { data: operationsData } = useFetchList("/getRecords", operationPayload);
    useEffect(() => {
        if (operationsData) {
            const options = operationsData.map((operation) => ({
                value: operation.id,
                label: operation.operation_name,
            }));
            setOperationOptions(options);
        }
    }, [operationsData]);

    const editpagePayload = {
        modelName: "machine_operation_mappings",
        schema: "public",
        whereCondition: { id: parseInt(id) }
    };

    const { data: machineoperationsData, loading, error } = useFetchById("/getRecords", editpagePayload);
    useEffect(() => {
        if (machineoperationsData && Array.isArray(machineoperationsData) && machineoperationsData.length > 0) {
            const operation = machineoperationsData[0]; // Extract the first object from the array
            setFormData({
                operationName: operation.operation_id || "",
                machineName: operation.machine_id || "",
                hourly_rate: operation.hourly_rate || "",
                is_active: operation.is_active === "Active",
            });
        }
    }, [machineoperationsData]);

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

        if (!String(formData.machineName).trim()) {
            newErrors.machineName = 'Machine Name cannot be blank.';
            valid = false;
        }
        if (!String(formData.operationName).trim()) {
            newErrors.operationName = 'Operation Name cannot be blank.';
            valid = false;
        }
        if (!String(formData.hourly_rate).trim()) {
            newErrors.hourly_rate = 'Machine Hourly Rate cannot be blank.';
            valid = false;
        }
        if (!valid) {
            setErrors(newErrors);
            return;
        }

        const payload = {
            modelName: "machine_operation_mappings",
            schema: "public",
            inputData: {
                organization_id: 1,
                machine_id: formData.machineName,
                operation_id: formData.operationName,
                hourly_rate: formData.hourly_rate,
                is_active: formData.is_active ? "Active" : "Inactive", // Ensure correct values
                created_by: 1,
                updated_by: 1,
            },
        };
        try {
            let response;
            let action = id ? "updated" : "created";
            let successMessage = `Machine Operation mapping ${action} successfully!`;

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
            navigate("/machine-operation-mappings"); // Redirect to listing page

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
                            <div className='row g-3 align-items-start'>
                                {/* Left Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Machine{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${errors.machineName
                                                    ? 'is-invalid'
                                                    : ''
                                                }`}
                                            options={machineOptions}
                                            value={machineOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.machineName
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'machineName',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Machine Name'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => { }}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.machineName
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.machineName
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.machineName
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.machineName && (
                                            <div className='invalid-feedback'>
                                                {errors.machineName}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Operation{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${errors.operationName
                                                    ? 'is-invalid'
                                                    : ''
                                                }`}
                                            options={operationOptions}
                                            value={operationOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.operationName
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'operationName',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Operation Name '
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => { }}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.operationName
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.operationName
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.operationName
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.operationName && (
                                            <div className='invalid-feedback'>
                                                {errors.operationName}
                                            </div>
                                        )}
                                    </div>

                                    <div className='form-check form-switch'>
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

                                {/* Right Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label
                                            htmlFor='hourly_rate'
                                            className='form-label custom-label'
                                        >
                                            Machine Hourly Rate{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='hourly_rate'
                                            placeholder='Enter Machine Hourly Rate'
                                            className={`form-control font-size-13 ${errors.hourly_rate
                                                    ? 'is-invalid'
                                                    : ''
                                                }`}
                                            value={formData.hourly_rate}
                                            onChange={handleChange}
                                        />
                                        {errors.hourly_rate && (
                                            <div className='invalid-feedback'>
                                                {errors.hourly_rate}
                                            </div>
                                        )}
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

export default CreateMachineOperationMapping;
