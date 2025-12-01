import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';

const CreateToolChecklist = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        tool: '',
        frequency: '',
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
     const [toolOptions, setToolOptions] = useState([]);

    useEffect(() => {
         const tools = JSON.parse(localStorage.getItem('toolsFormData')) || [];
         const options = tools.map((tool) => ({
             value: tool.toolName,
             label: tool.toolName,
         }));

        setToolOptions(options);
        const storedData =
            JSON.parse(localStorage.getItem('toolchecklistsFormData')) || [];
        const foundCustomer = storedData.find(
            (customer) => customer.id === parseInt(id)
        );

        if (foundCustomer) {
            setFormData(foundCustomer);
        }
    }, [id]);
      const frequencyOptions = [
          { value: 'Daily', label: 'Daily' },
          { value: 'Weekly', label: 'Weekly' },
          { value: 'Monthly', label: 'Monthly' },
          { value: 'Quarterly', label: 'Quarterly' },
      ];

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
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: value ? '' : prevErrors[name],
        }));
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        let newErrors = {};
        let valid = true;

        if (!formData.tool.trim()) {
            newErrors.tool = 'Tool cannot be blank.';
            valid = false;
        }
        if (!formData.frequency.trim()) {
            newErrors.frequency = 'Frequency cannot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        let existingData =
            JSON.parse(localStorage.getItem('toolchecklistsFormData')) || [];

        if (id) {
            existingData = existingData.map((customer) =>
                customer.id === parseInt(id)
                    ? { ...customer, ...formData }
                    : customer
            );
        } else {
            const newEntry = {
                id: existingData.length + 1,
                ...formData,
            };
            existingData.push(newEntry);
        }

        localStorage.setItem(
            'toolchecklistsFormData',
            JSON.stringify(existingData)
        );
        setFormData({});
        navigate('/tool-checklists');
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
                                            Tool{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.tool ? 'is-invalid' : ''
                                            }`}
                                            options={toolOptions}
                                            value={toolOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.tool
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'tool',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Tool'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor: errors.tool
                                                        ? '#dee2e6'
                                                        : base.borderColor,
                                                    boxShadow: errors.tool
                                                        ? '0 0 0 0.5px red'
                                                        : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor: errors.tool
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.tool && (
                                            <div className='invalid-feedback'>
                                                {errors.tool}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Frequency{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.frequency
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            options={frequencyOptions}
                                            value={frequencyOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.frequency
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'frequency',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Frequency'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.frequency
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow: errors.frequency
                                                        ? '0 0 0 0.5px red'
                                                        : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.frequency
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.frequency && (
                                            <div className='invalid-feedback'>
                                                {errors.frequency}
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

export default CreateToolChecklist;
