import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';

const CreateToolSpecification = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        plant: '',
        toolSpecificationDesc: '',
        isActive: false,
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('toolSpecificationData')) || [];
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

    const handleFormSubmit = (e) => {
        e.preventDefault();
        let newErrors = {};
        let valid = true;

        if (!formData.plant.trim()) {
            newErrors.plant = 'Plant cannnot be blank.';
            valid = false;
        }
        if (!formData.toolSpecificationDesc.trim()) {
            newErrors.toolSpecificationDesc = 'Tool Specification Description cannnot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        let existingData =
            JSON.parse(localStorage.getItem('toolSpecificationData')) || [];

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
            'toolSpecificationData',
            JSON.stringify(existingData)
        );
        setFormData({ plant: '',toolSpecificationDesc:'', isActive: false });
        navigate('/tool-specifications');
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
                                            Plant{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.plant ? 'is-invalid' : ''
                                            }`}
                                            options={plantOptions}
                                            value={plantOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.plant
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'plant',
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
                                                    borderColor: errors.plant
                                                        ? '#dee2e6'
                                                        : base.borderColor,
                                                    boxShadow: errors.plant
                                                        ? '0 0 0 0.5px red'
                                                        : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.plant
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.plant && (
                                            <div className='invalid-feedback'>
                                                {errors.plant}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className='col-12 col-sm-6'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Tool Specification Description{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <textarea
                                            className={`form-control font-size-13 ${
                                                errors.toolSpecificationDesc
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='toolSpecificationDesc'
                                            value={
                                                formData.toolSpecificationDesc ||
                                                ''
                                            }
                                            onChange={handleChange}
                                            placeholder='Enter Tool Specification Description'
                                        />
                                        {errors.toolSpecificationDesc && (
                                            <div className='invalid-feedback'>
                                                {errors.toolSpecificationDesc}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className='col-12 col-sm-6 d-flex align-items-center'>
                                    <div className='form-check form-switch ms-3'>
                                        <input
                                            type='checkbox'
                                            name='isActive'
                                            className='form-check-input'
                                            id='isActive'
                                            checked={formData.isActive}
                                            onChange={handleChange}
                                        />
                                        <label
                                            htmlFor='isActive'
                                            className='form-check-label ms-2'
                                        >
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

export default CreateToolSpecification;
