import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';

const CreateToolSubcategory = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        toolCategory: '',
        toolSubcategory: '',
        isActive: false,
    });
    const [errors, setErrors] = useState({});
    const [toolCategories, setToolCategories] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
         const categories =
             JSON.parse(localStorage.getItem('toolCategoryData')) || [];
             const options = categories.map((category) => ({
                 value: category.toolCategory, // Assuming `soNumber` exists in your data
                 label: category.toolCategory, // You can modify this if needed
             }));

         setToolCategories(options);
        const storedData =
            JSON.parse(localStorage.getItem('toolSubcategoryData')) || [];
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
   
    console.log("toolCategory",toolCategories);
    const handleFormSubmit = (e) => {
        e.preventDefault();
        let newErrors = {};
        let valid = true;

        if (!formData.toolCategory.trim()) {
            newErrors.toolCategory = 'Tool Category cannnot be blank.';
            valid = false;
        }
        if (!formData.toolSubcategory.trim()) {
            newErrors.toolSubcategory = 'Tool Subcategory cannnot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        let existingData =
            JSON.parse(localStorage.getItem('toolSubcategoryData')) || [];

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
            'toolSubcategoryData',
            JSON.stringify(existingData)
        );
        setFormData({
            toolCategory: '',
            toolSubcategory: '',
            isActive: false,
        });
        navigate('/tool-subcategories');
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
                                            Tool Category{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.toolCategory
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            options={toolCategories}
                                            value={toolCategories?.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.toolCategory
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'toolCategory',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Tool Category'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.toolCategory
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.toolCategory
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.toolCategory
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.toolCategory && (
                                            <div className='invalid-feedback'>
                                                {errors.toolCategory}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className='col-12 col-sm-6'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Tool Subcategory{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <textarea
                                            className={`form-control font-size-13 ${
                                                errors.toolSubcategory
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='toolSubcategory'
                                            value={
                                                formData.toolSubcategory || ''
                                            }
                                            onChange={handleChange}
                                            placeholder='Enter Tool Subcategory'
                                        />
                                        {errors.toolSubcategory && (
                                            <div className='invalid-feedback'>
                                                {errors.toolSubcategory}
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

export default CreateToolSubcategory;
