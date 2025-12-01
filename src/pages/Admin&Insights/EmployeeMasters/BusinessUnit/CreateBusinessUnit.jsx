import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';

const CreateBusinessUnit = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        businessUnit: '',
        isActive: false,
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('businessFormData')) || [];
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

    const handleFormSubmit = (e) => {
        e.preventDefault();
        let newErrors = {};
        let valid = true;

        if (!formData.businessUnit.trim()) {
            newErrors.businessUnit = 'Business Unit cannnot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        let existingData =
            JSON.parse(localStorage.getItem('businessFormData')) || [];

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

        localStorage.setItem('businessFormData', JSON.stringify(existingData));
        setFormData({ businessUnit: '', isActive: false });
        navigate('/business-units');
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
                                            htmlFor='designation'
                                            className='form-label custom-label'
                                        >
                                            Business Unit{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='businessUnit'
                                            placeholder='Enter Business Unit'
                                            className={`form-control font-size-13 ${
                                                errors.businessUnit
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.businessUnit}
                                            onChange={handleChange}
                                        />
                                        {errors.businessUnit && (
                                            <div className='invalid-feedback'>
                                                {errors.businessUnit}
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

export default CreateBusinessUnit;
