import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
const customerFormFields = [
    {
        name: 'client_name',
        label: 'Customer Name',
        placeholder: 'Enter Customer Name',
        required: true,
        type: 'text',
    },
    {
        name: 'customerCode',
        label: 'Customer Code',
        placeholder: 'Enter Customer Code',
        type: 'text',
    },
    {
        name: 'gstin',
        label: 'GSTIN Number',
        placeholder: 'Enter GSTIN Number',
        required: true,
        type: 'text',
    },
    {
        name: 'address',
        label: 'Address',
        placeholder: 'Enter Address',
        required: true,
        type: 'textarea',
    },
    {
        name: 'contactPerson',
        label: 'Contact Person Name',
        placeholder: 'Enter Contact Person',
        type: 'text',
        required: true,
    },
    {
        name: 'contactMobile',
        label: 'Contact Person Mobile Number',
        placeholder: 'Enter Contact Mobile',
        required: true,
        type: 'text',
    },
    {
        name: 'contactEmail',
        label: 'Contact Person E-Mail',
        placeholder: 'Enter Contact E-Mail',
        required: true,
        type: 'text',
    },
    {
        name: 'country',
        label: 'Country',
        placeholder: 'Enter Country',
        required: true,
        type: 'text',
    },
    {
        name: 'state',
        label: 'State',
        placeholder: 'Enter State',
        required: true,
        type: 'text',
    },
    {
        name: 'city',
        label: 'City',
        placeholder: 'Enter City',
        required: true,
        type: 'text',
    },
    {
        name: 'pincode',
        label: 'Pincode',
        placeholder: 'Enter Pincode',
        required: true,
        type: 'text',
    },

    {
        name: 'phoneNumber',
        label: 'Phone Number ',
        placeholder: 'Enter Phone Number ',
        required: true,
        type: 'text',
    },

    {
        name: 'mobileNumber',
        label: 'Mobile Number',
        placeholder: 'Enter Mobile Number',
        required: true,
        type: 'text',
    },

    {
        name: 'email',
        label: 'E-Mail',
        placeholder: 'Enter E-Mail',
        required: true,
        type: 'text',
    },

    { name: 'status', label: 'Status', type: 'toggle' },
];
const CreateCustomer = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({ status: true });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
useEffect(() => {
    const storedData =
        JSON.parse(localStorage.getItem('clientsFormData')) || [];

    // Find the record matching the given ID
    const foundCustomer = storedData?.find(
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

        // Clear error message when valid input is entered
        setErrors((prev) => ({
            ...prev,
            [name]: '', // Clear the error
        }));
    };
    const handleFormSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        let data = {};
        let newErrors = {};
        let valid = true;

        customerFormFields.forEach((field) => {
            let value = formData.get(field.name);

            // Handle checkbox and toggle values
            if (field.type === 'checkbox' || field.type === 'toggle') {
                data[field.name] = value === 'on' ? true : false;
            } else {
                data[field.name] = value?.trim() || '';
            }

            // Validate required fields
            if (field.required && !data[field.name]) {
                newErrors[field.name] = `${field.label} cannot be blank.`;
            }
        });

        // If errors exist, stop submission
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        console.log('Form Data:', {
            ...data,
        });
     
         let existingData =
             JSON.parse(localStorage.getItem('clientsFormData')) || [];

       
         if (id) {
             // **Update existing record**
              existingData = existingData.map((customer) =>
                  customer.id === parseInt(id)
                      ? {
                            ...customer,
                            ...data
                        } // Ensure contactDetails & authorizedEmails are included
                      : customer
              );
         } else {
             // **Create new entry with an ID**
              const newEntry = {
                  id: existingData.length + 1, // Incremental ID
                  ...data
              };
             existingData.push(newEntry);
         }

         // Store updated data
         localStorage.setItem('clientsFormData', JSON.stringify(existingData));
        setFormData({});
        navigate('/client-masters');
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
                            <div className='row mb-3'>
                                {customerFormFields.map((field, index) => (
                                    <div
                                        className={`col-${
                                            field.col?.xs || 12
                                        } col-sm-${field.col?.sm || 6} col-md-${
                                            field.col?.md || 6
                                        } col-lg-${field.col?.lg || 6} col-xl-${
                                            field.col?.xl || 6
                                        }`}
                                        key={index}
                                    >
                                        <div className='mb-3'>
                                            {field.type !== 'checkbox' &&
                                                field.type !== 'toggle' && (
                                                    <label
                                                        htmlFor={field.name}
                                                        className='form-label custom-label'
                                                    >
                                                        {field.label}{' '}
                                                        {field.required && (
                                                            <span className='text-danger'>
                                                                *
                                                            </span>
                                                        )}
                                                    </label>
                                                )}

                                            {field.type === 'textarea' ? (
                                                <textarea
                                                    name={field.name}
                                                    placeholder={
                                                        field.placeholder
                                                    }
                                                    className={`form-control font-size-13 ${
                                                        errors[field.name]
                                                            ? 'is-invalid'
                                                            : ''
                                                    }`}
                                                    rows='3'
                                                    value={
                                                        formData[field.name] ||
                                                        ''
                                                    }
                                                    onChange={handleChange}
                                                />
                                            ) : field.type === 'checkbox' ? (
                                                <div className='form-check mt-3'>
                                                    <input
                                                        type='checkbox'
                                                        name={field.name}
                                                        className='form-check-input'
                                                        id={field.name}
                                                        checked={
                                                            formData[
                                                                field.name
                                                            ] || false
                                                        }
                                                        onChange={handleChange}
                                                    />
                                                    <label
                                                        htmlFor={field.name}
                                                        className='form-check-label'
                                                    >
                                                        {field.label}
                                                    </label>
                                                </div>
                                            ) : field.type === 'toggle' ? (
                                                <div className='form-check form-switch mt-3'>
                                                    <input
                                                        type='checkbox'
                                                        name={field.name}
                                                        className='form-check-input'
                                                        id={field.name}
                                                        checked={
                                                            formData[
                                                                field.name
                                                            ] || false
                                                        }
                                                        onChange={handleChange}
                                                    />
                                                    <label
                                                        htmlFor={field.name}
                                                        className='form-check-label'
                                                    >
                                                        {field.label}
                                                    </label>
                                                </div>
                                            ) : (
                                                <input
                                                    type={field.type || 'text'}
                                                    name={field.name}
                                                    placeholder={
                                                        field.placeholder
                                                    }
                                                    className={`form-control font-size-13 ${
                                                        errors[field.name]
                                                            ? 'is-invalid'
                                                            : ''
                                                    }`}
                                                    value={
                                                        formData[field.name] ||
                                                        ''
                                                    }
                                                    onChange={handleChange}
                                                />
                                            )}

                                            {errors[field.name] && (
                                                <div className='text-danger small mt-1'>
                                                    {errors[field.name]}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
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

export default CreateCustomer;
