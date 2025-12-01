import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';

const CreateDownTimeReason = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        downtimereasonCategory: '',
        downtimereasonDisc: '',
        isActive: false,
    });
    const [errors, setErrors] = useState({});
    const [downtimereasonCategories, setDownTimeReasonCategories] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const categories =
            JSON.parse(localStorage.getItem('downtimereasonCategoryData')) ||
            [];
             const options = categories.map((category) => ({
                 value: category.downtimereasonCategory,
                 label: category.downtimereasonCategory,
             }));
        setDownTimeReasonCategories(options);
        const storedData =
            JSON.parse(localStorage.getItem('downtimereasonData')) || [];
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

        if (!formData.downtimereasonCategory.trim()) {
            newErrors.downtimereasonCategory =
                'Down Time Reason Category cannnot be blank.';
            valid = false;
        }
        if (!formData.downtimereasonDisc.trim()) {
            newErrors.downtimereasonDisc =
                'Down Time Reason Description cannnot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        let existingData =
            JSON.parse(localStorage.getItem('downtimereasonData')) || [];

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
            'downtimereasonData',
            JSON.stringify(existingData)
        );
        setFormData({
            downtimereasonCategory: '',
            downtimereasonDisc: '',
            isActive: false,
        });
        navigate('/down-time-reasons');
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
                                            Down Time Reason Category{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        {/* <select
                                            // className='form-control font-size-13'
                                            className={`form-control font-size-13 ${
                                                errors.downtimereasonCategory
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='downtimereasonCategory'
                                            value={
                                                formData.downtimereasonCategory ||
                                                ''
                                            }
                                            onChange={handleChange}
                                        >
                                            <option value=''>
                                                Select Down Time Reason Category
                                            </option>
                                            {downtimereasonCategories.map(
                                                (category) => (
                                                    <option
                                                        key={category.id}
                                                        value={
                                                            category.downtimereasonCategory
                                                        }
                                                    >
                                                        {
                                                            category.downtimereasonCategory
                                                        }
                                                    </option>
                                                )
                                            )}
                                        </select> */}
                                        <Select
                                            className={`font-size-13 ${
                                                errors.downtimereasonCategory
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            options={downtimereasonCategories}
                                            value={downtimereasonCategories.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.downtimereasonCategory
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'downtimereasonCategory',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Down Time Reason Category'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.downtimereasonCategory
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.downtimereasonCategory
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.downtimereasonCategory
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.downtimereasonCategory && (
                                            <div className='invalid-feedback'>
                                                {errors.downtimereasonCategory}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className='col-12 col-sm-6'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Down Time Reason Description{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <textarea
                                            className={`form-control font-size-13 ${
                                                errors.downtimereasonDisc
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='downtimereasonDisc'
                                            value={
                                                formData.downtimereasonDisc ||
                                                ''
                                            }
                                            onChange={handleChange}
                                            placeholder='Enter Down Time Reason Description'
                                        />
                                        {errors.downtimereasonDisc && (
                                            <div className='invalid-feedback'>
                                                {errors.downtimereasonDisc}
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

export default CreateDownTimeReason;
