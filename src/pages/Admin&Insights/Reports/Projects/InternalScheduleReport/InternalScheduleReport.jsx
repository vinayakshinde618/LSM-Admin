import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';

const InternalScheduleReport = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        projectName: '',
    });
    const [errors, setErrors] = useState({});
    const [projectOptions, setProjectOptions] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const categories =
            JSON.parse(localStorage.getItem('projectData')) || [];
               const options = categories.map((category) => ({
                   value: category.soNumber, // Assuming `soNumber` exists in your data
                   label: category.soNumber, // You can modify this if needed
               }));

               setProjectOptions(options);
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

    const handleFormSubmit = (e) => {
        e.preventDefault();
        let newErrors = {};
        let valid = true;

        if (!formData.projectName.trim()) {
            newErrors.projectName = 'Project Name cannnot be blank.';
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
       // navigate('/tool-subcategories');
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
                                <div className='col-12'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            SO Number (Project Name){' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.projectName
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            options={projectOptions}
                                            value={projectOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.projectName
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'projectName',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Project Name'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.projectName
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.projectName
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.projectName
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.projectName && (
                                            <div className='invalid-feedback'>
                                                {errors.projectName}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className='mt-3'>
                                <button
                                    type='submit'
                                    className='btn btn-primary'
                                    style={{ width: '130px', fontSize: '13px' }}
                                >
                                    {id ? 'Update' : 'Show Report'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default InternalScheduleReport;
