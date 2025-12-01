import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
const CreateTeam = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        plantName: '',
        head: '',
        businessUnit: '',
        team: '',
        email: '',
        isActive: false,
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('teamFormData')) || [];
        const foundCustomer = storedData.find(
            (customer) => customer.id === parseInt(id)
        );

        if (foundCustomer) {
            setFormData(foundCustomer);
        }
    }, [id]);
     const plantOptions = [
         { value: 'LL-Pune', label: 'LL-Pune' },
         { value: 'LL-Mumbai', label: 'LL-Mumbai' },
         { value: 'LL-LogicAb', label: 'LL-LogicAb' },
     ];
      const businessUnitOptions = [
          { value: 'Business1', label: 'Business1' },
          { value: 'Business2', label: 'Business2' },
          { value: 'Business3', label: 'Business3' },
      ];
       const headOptions = [
           { value: 'Akshay', label: 'Askhay' },
           { value: 'Sagar', label: 'Sagar' },
           { value: 'Rohit', label: 'Rohit' },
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

        // if (!formData.email.trim()) {
        //     newErrors.email = 'E-Mail cannot be blank.';
        //     valid = false;
        // }
        //  if (!formData.plantName.trim()) {
        //      newErrors.plantName = 'plantName cannot be blank.';
        //      valid = false;
        //  }
        if (!formData.businessUnit.trim()) {
            newErrors.businessUnit = 'Business Unit cannot be blank.';
            valid = false;
        }
         if (!formData.head.trim()) {
             newErrors.head = 'Head cannot be blank.';
             valid = false;
         }
          if (!formData.team.trim()) {
              newErrors.team = 'Team cannot be blank.';
              valid = false;
          }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        let existingData =
            JSON.parse(localStorage.getItem('teamFormData')) || [];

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
            'teamFormData',
            JSON.stringify(existingData)
        );
        setFormData({});
        navigate('/teams');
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
                                            Plant Name
                                        </label>
                                        <Select
                                            className='font-size-13'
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
                                        />
                                    </div>

                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Business Unit{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.businessUnit
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            options={businessUnitOptions}
                                            value={businessUnitOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.businessUnit
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'businessUnit',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Business Unit'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.businessUnit
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.businessUnit
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.businessUnit
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.businessUnit && (
                                            <div className='invalid-feedback'>
                                                {errors.businessUnit}
                                            </div>
                                        )}
                                    </div>

                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Team{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='team'
                                            placeholder='Enter Team'
                                            className={`form-control font-size-13 ${
                                                errors.team ? 'is-invalid' : ''
                                            }`}
                                            value={formData.team}
                                            onChange={handleChange}
                                        />
                                        {errors.team && (
                                            <div className='invalid-feedback'>
                                                {errors.team}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Head{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            classNamePrefix='custom-select'
                                            className={`font-size-13 ${
                                                errors.head ? 'is-invalid' : ''
                                            }`}
                                            options={headOptions}
                                            value={headOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.head
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'head',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Head'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor: errors.head
                                                        ? '#dee2e6'
                                                        : base.borderColor,
                                                    boxShadow: errors.head
                                                        ? '0 0 0 0.5px red'
                                                        : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor: errors.head
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.head && (
                                            <div className='invalid-feedback'>
                                                {errors.head}
                                            </div>
                                        )}
                                    </div>

                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            E-Mail{' '}
                                        </label>
                                        <input
                                            type='text'
                                            name='email'
                                            placeholder='Enter E-Mail'
                                            className={`form-control font-size-13 ${
                                                errors.email ? 'is-invalid' : ''
                                            }`}
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className='mb-3 d-flex align-items-center'>
                                        <div className='form-check form-switch'>
                                            <input
                                                className='form-check-input'
                                                name='isActive'
                                                type='checkbox'
                                                checked={formData.isActive}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <label className='form-label me-2 custom-label'>
                                            Is Active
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

export default CreateTeam;
