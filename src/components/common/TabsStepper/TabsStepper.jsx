import React, { useState, useEffect } from 'react';

const TabsStepper = ({
    steps,
    renderStepContent,
    onSubmit,
    initialData = {},
    showSubmitButton = true,
}) => {
    const [activeStep, setActiveStep] = useState(0);
    const [formData, setFormData] = useState(initialData);
    const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);

    useEffect(() => {
        const allFieldsFilled = Object.values(formData).every(
            (value) => value.trim() !== ''
        );
        setIsSubmitDisabled(
            !(activeStep === steps.length - 1 && allFieldsFilled)
        );
    }, [formData, activeStep, steps.length]);

    return (
        <div className='custom-stepper-container shadow bg-white'>
            <ul
                className='custom-stepper-tabs d-flex justify-content-between'
                // style={{ flexWrap: 'nowrap' }}
            >
                {steps.map((label, index) => (
                    <li
                        className='custom-stepper-item'
                        key={index}
                        style={{ flex: '1 1 auto', minWidth: '80px' }}
                    >
                        <button
                            className={`custom-stepper-link fw-bold font-size-13 py-4 ${
                                index === activeStep ? 'active' : ''
                            }`}
                            onClick={() => setActiveStep(index)}
                            style={{
                                backgroundColor:
                                    index === activeStep
                                        ? '#f9f9f9'
                                        : 'transparent',
                                border: 'none',
                                width: '100%',
                                borderBottom:
                                    index === activeStep
                                        ? '3px solid blue'
                                        : 'none',
                            }}
                        >
                            {label}
                        </button>
                    </li>
                ))}
            </ul>

            <form className='custom-stepper-content'>
                <div className='custom-stepper-pane'>
                    {renderStepContent(activeStep, formData, setFormData)}
                </div>
            </form>
 {showSubmitButton && (
            <div className='custom-stepper-buttons d-flex justify-content-start mt-3'>
                <button
                    className='btn btn-primary m-3'
                    onClick={(e) => onSubmit(e)}
                    //disabled={isSubmitDisabled}
                >
                    Submit
                </button>
            </div>
 )}
        </div>
    );
};

export default TabsStepper;
