import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
const customerFormFields = [
    {
        name: 'operation',
        label: 'Operation',
        placeholder: 'Enter Operation',
        required: true,
        type: 'text',
    },
    { name: 'isActive', label: 'Is Active', type: 'toggle' },
];
const initialTaskFields = {
    tool: '',
};
const CreateOperation = () => {
    const { id } = useParams();
    const [toolDetails, setToolDetails] = useState([]);
   const [formData, setFormData] = useState({
           operation: '',
           isActive: true,
       });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('operationsFormData')) || [];

        // Find the record matching the given ID
        const foundCustomer = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );

        if (foundCustomer) {
            setFormData(foundCustomer);
        }
        if (foundCustomer) {
            setToolDetails(foundCustomer.toolDetails || []);
        }
    }, [id]);
    const handleAddContact = () => {
        setToolDetails([...toolDetails, initialTaskFields]);
    };
    const handleContactChange = (index, field, value) => {
        setToolDetails((prevContacts) =>
            prevContacts.map((contact, i) =>
                i === index ? { ...contact, [field]: value } : contact
            )
        );

        setErrors((prev) => ({
            ...prev,
            [`toolDetails.${index}.${field}`]: value.trim()
                ? ''
                : prev[`toolDetails.${index}.${field}`],
        }));
    };

    // Function to remove a contact row
    const handleRemoveContact = (index) => {
        const updatedContacts = toolDetails.filter((_, i) => i !== index);
        setToolDetails(updatedContacts);
        setErrors({});
    };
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
        let data = { ...formData }; // Ensure data is populated
        let newErrors = {};
        let valid = true;

        // Validate operation field
        if (!formData.operation.trim()) {
            newErrors.operation = 'Operation cannot be blank.'; // Fixed typo
            valid = false;
        }

        // Validate tool details
        toolDetails.forEach((contact, index) => {
            if (!contact.tool.trim()) {
                newErrors[`toolDetails.${index}.tool`] =
                    'Tool cannot be blank.';
                valid = false;
            }
        });

        // If errors exist, stop submission
        if (!valid) {
            setErrors(newErrors);
            return;
        }

        setErrors({});

        let existingData =
            JSON.parse(localStorage.getItem('operationsFormData')) || [];

        if (id) {
            // Update existing record
            existingData = existingData.map((customer) =>
                customer.id === parseInt(id)
                    ? { ...customer, ...data, toolDetails }
                    : customer
            );
        } else {
            // Create new entry with an ID
            const newEntry = {
                id: existingData.length + 1, // Incremental ID
                ...data,
                toolDetails,
            };
            existingData.push(newEntry);
        }

        // Store updated data
        localStorage.setItem(
            'operationsFormData',
            JSON.stringify(existingData)
        );

        // Reset form
        setFormData({ operation: '', isActive: false });
        setToolDetails([]);
        navigate('/operations');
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
                                            htmlFor='operation'
                                            className='form-label custom-label'
                                        >
                                            Operation{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='operation'
                                            placeholder='Enter Operation'
                                            className={`form-control font-size-13 ${
                                                errors.operation
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.operation}
                                            onChange={handleChange}
                                        />
                                        {errors.operation && (
                                            <div className='invalid-feedback'>
                                                {errors.operation}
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
                                    type='button'
                                    onClick={handleAddContact}
                                    //   variant='primary'
                                    class='btn btn-primary mb-3'
                                    style={{
                                        width: '162px',
                                        height: '38px',
                                        fontSize: '13px',
                                    }}
                                >
                                    Add Tool
                                </button>
                                <div className='table-container'>
                                    <table
                                        class='table table-striped table-bordered table-hover custom-table'
                                        style={{ overflowX: 'auto' }}
                                    >
                                        <thead>
                                            <tr>
                                                <th>
                                                    Tool
                                                    <span className='text-danger ms-1'>
                                                        *
                                                    </span>
                                                </th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {toolDetails.map(
                                                (contact, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <input
                                                                type='text'
                                                                className={`form-control ${
                                                                    errors[
                                                                        `toolDetails.${index}.tool`
                                                                    ]
                                                                        ? 'is-invalid'
                                                                        : ''
                                                                }`}
                                                                value={
                                                                    contact.tool
                                                                }
                                                                onChange={(e) =>
                                                                    handleContactChange(
                                                                        index,
                                                                        'tool',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors[
                                                                `toolDetails.${index}.tool`
                                                            ] && (
                                                                <div className='invalid-feedback'>
                                                                    {
                                                                        errors[
                                                                            `toolDetails.${index}.tool`
                                                                        ]
                                                                    }
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <button
                                                                class='btn btn-danger btn-sm'
                                                                onClick={() =>
                                                                    handleRemoveContact(
                                                                        index
                                                                    )
                                                                }
                                                            >
                                                                X
                                                            </button>
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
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

export default CreateOperation;
