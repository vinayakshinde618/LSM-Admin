import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';

const CreateInstrument = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        plantName: '',
        instrumentName: '',
        instrumentType: '',
        dateOfInstallation: '',
    });
    const [errors, setErrors] = useState({});
    const [plantOptions, setPlantOptions] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
         const plants =
             JSON.parse(localStorage.getItem('plantsFormData')) || [];
         const options = plants.map((plant) => ({
             value: plant.plantName,
             label: plant.plantName,
         }));

         setPlantOptions(options);
        const storedData =
            JSON.parse(localStorage.getItem('instrumentsFormData')) || [];
        const foundCustomer = storedData.find(
            (customer) => customer.id === parseInt(id)
        );

        if (foundCustomer) {
            setFormData(foundCustomer);
        }
    }, [id]);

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

         if (!formData.plantName.trim()) {
             newErrors.plantName = 'Plant Name cannot be blank.';
             valid = false;
         }
        if (!formData.instrumentName.trim()) {
            newErrors.instrumentName = 'Instrument Name cannot be blank.';
            valid = false;
        }
        if (!formData.instrumentType.trim()) {
            newErrors.instrumentType = 'Instrument Type cannot be blank.';
            valid = false;
        }
        if (!formData.dateOfInstallation.trim()) {
            newErrors.dateOfInstallation = 'Date Of Installation cannot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        let existingData =
            JSON.parse(localStorage.getItem('instrumentsFormData')) || [];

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
            'instrumentsFormData',
            JSON.stringify(existingData)
        );
        setFormData({});
        navigate('/instruments');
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
                                            Plant Name{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.plantName
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            options={plantOptions}
                                            value={plantOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.plantName
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'plantName',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Plant Name'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.plantName
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow: errors.plantName
                                                        ? '0 0 0 0.5px red'
                                                        : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.plantName
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.plantName && (
                                            <div className='invalid-feedback'>
                                                {errors.plantName}
                                            </div>
                                        )}
                                    </div>

                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Instrument Type{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='instrumentType'
                                            placeholder='Enter Instrument Type'
                                            className={`form-control font-size-13 ${
                                                errors.instrumentType
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.instrumentType}
                                            onChange={handleChange}
                                        />
                                        {errors.instrumentType && (
                                            <div className='invalid-feedback'>
                                                {errors.instrumentType}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Instrument Name{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='instrumentName'
                                            placeholder='Enter Instrument Name'
                                            className={`form-control font-size-13 ${
                                                errors.instrumentName
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.instrumentName}
                                            onChange={handleChange}
                                        />
                                        {errors.instrumentName && (
                                            <div className='invalid-feedback'>
                                                {errors.instrumentName}
                                            </div>
                                        )}
                                    </div>

                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Date Of Installation{' '}
                                        </label>
                                        <input
                                            type='date'
                                            name='dateOfInstallation'
                                            placeholder='Enter Date Of Installation'
                                            className={`form-control font-size-13 ${
                                                errors.dateOfInstallation
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.dateOfInstallation}
                                            onChange={handleChange}
                                        />
                                        {errors.dateOfInstallation && (
                                            <div className='invalid-feedback'>
                                                {errors.dateOfInstallation}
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

export default CreateInstrument;
