import React, { useState } from 'react';
const CustomForm = ({ formFields, onSubmit, hideSubmitButton = false }) => {
    const [errors, setErrors] = useState({});
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        let data = {};
        let newErrors = {};

        formFields.forEach((field) => {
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
        onSubmit(data);
    };
    return (
        <div className='container p-4'>
            <p className='text-muted pb-1'>
                Fields marked with{' '}
                <span className='text-danger fw-bold'>*</span> are required.
            </p>
            <form onSubmit={handleSubmit}>
                <div className='row mb-3'>
                    {formFields.map((field, index) => (
                        <div
                            className={`col-${field.col?.xs || 12} col-sm-${
                                field.col?.sm || 6
                            } col-md-${field.col?.md || 6} col-lg-${
                                field.col?.lg || 6
                            } col-xl-${field.col?.xl || 6}`}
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
                                        placeholder={field.placeholder}
                                        className={`form-control ${
                                            errors[field.name]
                                                ? 'is-invalid'
                                                : ''
                                        }`}
                                        rows='3'
                                    />
                                ) : field.type === 'checkbox' ? (
                                    <div className='form-check mt-3'>
                                        <input
                                            type='checkbox'
                                            name={field.name}
                                            className='form-check-input'
                                            id={field.name}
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
                                        placeholder={field.placeholder}
                                        className={`form-control ${
                                            errors[field.name]
                                                ? 'is-invalid'
                                                : ''
                                        }`}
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
                {!hideSubmitButton && (
                    <div className='d-flex justify-content-center'>
                        <button type='submit' className='btn btn-primary'>
                            Submit
                        </button>
                    </div>
                )}
            </form>
        </div>
    );
};

export default CustomForm;
