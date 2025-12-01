import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
const customerFormFields = [
    {
        name: 'gate',
        label: 'Gate',
        placeholder: 'Enter Gate',
        required: true,
        type: 'textarea',
    },
    {
        name: 'description',
        label: 'Description',
        placeholder: 'Enter Description',
        required: false,
        type: 'textarea',
    },
];
const initialTaskFields = {
    taskid: '',
    task: '',
    role: '',
    completionPerc: '',
    projectType: '',
    email: '',
    attachment: '',
    isMandatory: '',
};
const CreateGatesTasks = () => {
    const { id } = useParams();
    const [taskDetails, setTaskDetails] = useState([]);
    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('gateandtaskFormData')) || [];

        // Find the record matching the given ID
        const foundCustomer = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );

        if (foundCustomer) {
            setFormData(foundCustomer);
        }
        if (foundCustomer) {
            setTaskDetails(foundCustomer.taskDetails || []);
        }
    }, [id]);
    const handleAddContact = () => {
        setTaskDetails([...taskDetails, initialTaskFields]);
    };
    const handleContactChange = (index, field, value) => {
        setTaskDetails((prevContacts) =>
            prevContacts.map((contact, i) =>
                i === index ? { ...contact, [field]: value } : contact
            )
        );

        setErrors((prev) => ({
            ...prev,
            [`taskDetails.${index}.${field}`]: value.trim()
                ? ''
                : prev[`taskDetails.${index}.${field}`],
        }));
    };

    // Function to remove a contact row
    const handleRemoveContact = (index) => {
        const updatedContacts = taskDetails.filter((_, i) => i !== index);
        setTaskDetails(updatedContacts);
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

        taskDetails.forEach((contact, index) => {
            if (!contact.taskid.trim()) {
                newErrors[`taskDetails.${index}.taskid`] =
                    'Task Id cannot be blank.';
                valid = false;
            }
            if (!contact.task.trim()) {
                newErrors[`taskDetails.${index}.task`] =
                    'Task cannot be blank.';
                valid = false;
            }
              if (!contact.role.trim()) {
                  newErrors[`taskDetails.${index}.role`] =
                      'Role cannot be blank.';
                  valid = false;
              }
               if (!contact.projectType.trim()) {
                   newErrors[`taskDetails.${index}.projectType`] =
                       'Project Type cannot be blank.';
                   valid = false;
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
            taskDetails,
        });

        let existingData =
            JSON.parse(localStorage.getItem('gateandtaskFormData')) || [];

        if (id) {
            // **Update existing record**
            existingData = existingData.map((customer) =>
                customer.id === parseInt(id)
                    ? {
                          ...customer,
                          ...data,
                          taskDetails,
                      } 
                    : customer
            );
        } else {
            // **Create new entry with an ID**
            const newEntry = {
                id: existingData.length + 1, // Incremental ID
                ...data,
                taskDetails,
            };
            existingData.push(newEntry);
        }

        // Store updated data
        localStorage.setItem(
            'gateandtaskFormData',
            JSON.stringify(existingData)
        );
        setFormData({});
        setTaskDetails([]);
        navigate('/gates-&-tasks');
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
                                            <textarea
                                                name={field.name}
                                                placeholder={field.placeholder}
                                                className={`form-control font-size-13 ${
                                                    errors[field.name]
                                                        ? 'is-invalid'
                                                        : ''
                                                }`}
                                                rows='3'
                                                value={
                                                    formData[field.name] || ''
                                                }
                                                onChange={handleChange}
                                            />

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
                                    Add Task Details
                                </button>
                                <div className='table-container'>
                                    <table
                                        class='table table-striped table-bordered table-hover custom-table'
                                        style={{ overflowX: 'auto' }}
                                    >
                                        <thead>
                                            <tr>
                                                <th>
                                                    Task Id
                                                    <span className='text-danger ms-1'>
                                                        *
                                                    </span>
                                                </th>
                                                <th>
                                                    Task
                                                    <span className='text-danger ms-1'>
                                                        *
                                                    </span>
                                                </th>
                                                <th>
                                                    Role
                                                    <span className='text-danger ms-1'>
                                                        *
                                                    </span>
                                                </th>
                                                <th>% completion</th>
                                                <th>
                                                    Project Type{' '}
                                                    <span className='text-danger ms-1'>
                                                        *
                                                    </span>
                                                </th>
                                                <th>Email ?</th>
                                                <th>Attachment ?</th>
                                                <th>Is Mandatory ?</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {taskDetails.map(
                                                (contact, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <input
                                                                type='text'
                                                                className={`form-control ${
                                                                    errors[
                                                                        `taskDetails.${index}.taskid`
                                                                    ]
                                                                        ? 'is-invalid'
                                                                        : ''
                                                                }`}
                                                                value={
                                                                    contact.taskid
                                                                }
                                                                onChange={(e) =>
                                                                    handleContactChange(
                                                                        index,
                                                                        'taskid',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors[
                                                                `taskDetails.${index}.taskid`
                                                            ] && (
                                                                <div className='invalid-feedback'>
                                                                    {
                                                                        errors[
                                                                            `taskDetails.${index}.taskid`
                                                                        ]
                                                                    }
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <input
                                                                type='text'
                                                                className={`form-control ${
                                                                    errors[
                                                                        `taskDetails.${index}.task`
                                                                    ]
                                                                        ? 'is-invalid'
                                                                        : ''
                                                                }`}
                                                                value={
                                                                    contact.task
                                                                }
                                                                onChange={(e) =>
                                                                    handleContactChange(
                                                                        index,
                                                                        'task',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors[
                                                                `taskDetails.${index}.task`
                                                            ] && (
                                                                <div className='invalid-feedback'>
                                                                    {
                                                                        errors[
                                                                            `taskDetails.${index}.task`
                                                                        ]
                                                                    }
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <input
                                                                type='text'
                                                                className={`form-control ${
                                                                    errors[
                                                                        `taskDetails.${index}.role`
                                                                    ]
                                                                        ? 'is-invalid'
                                                                        : ''
                                                                }`}
                                                                value={
                                                                    contact.role
                                                                }
                                                                onChange={(e) =>
                                                                    handleContactChange(
                                                                        index,
                                                                        'role',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors[
                                                                `taskDetails.${index}.role`
                                                            ] && (
                                                                <div className='invalid-feedback'>
                                                                    {
                                                                        errors[
                                                                            `taskDetails.${index}.role`
                                                                        ]
                                                                    }
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <input
                                                                type='text'
                                                                className='form-control'
                                                                value={
                                                                    contact.completionPerc
                                                                }
                                                                onChange={(e) =>
                                                                    handleContactChange(
                                                                        index,
                                                                        'completionPerc',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                type='text'
                                                                className={`form-control ${
                                                                    errors[
                                                                        `taskDetails.${index}.projectType`
                                                                    ]
                                                                        ? 'is-invalid'
                                                                        : ''
                                                                }`}
                                                                value={
                                                                    contact.projectType
                                                                }
                                                                onChange={(e) =>
                                                                    handleContactChange(
                                                                        index,
                                                                        'projectType',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors[
                                                                `taskDetails.${index}.role`
                                                            ] && (
                                                                <div className='invalid-feedback'>
                                                                    {
                                                                        errors[
                                                                            `taskDetails.${index}.role`
                                                                        ]
                                                                    }
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <input
                                                                type='text'
                                                                className='form-control'
                                                                value={
                                                                    contact.email
                                                                }
                                                                onChange={(e) =>
                                                                    handleContactChange(
                                                                        index,
                                                                        'email',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                type='text'
                                                                className='form-control'
                                                                value={
                                                                    contact.attachment
                                                                }
                                                                onChange={(e) =>
                                                                    handleContactChange(
                                                                        index,
                                                                        'attachment',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                        </td>
                                                        <td>
                                                            <input
                                                                type='text'
                                                                className='form-control'
                                                                value={
                                                                    contact.isMandatory
                                                                }
                                                                onChange={(e) =>
                                                                    handleContactChange(
                                                                        index,
                                                                        'isMandatory',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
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

export default CreateGatesTasks;
