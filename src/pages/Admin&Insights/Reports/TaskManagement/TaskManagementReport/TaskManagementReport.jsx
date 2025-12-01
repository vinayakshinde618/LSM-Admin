import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';


const TaskManagementReport = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        category: '',
        status: '',
        fromDate: '',
        toDate: '',
        fromTeam: '',
        toTeam: '',
        employee: '',
    });

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('plantsFormData')) || [];
        const foundCustomer = storedData.find(
            (customer) => customer.id === parseInt(id)
        );

        if (foundCustomer) {
            setFormData(foundCustomer);
        }
    }, [id]);
    const statusOptions = [
        { value: 'Open', label: 'Open' },
        { value: 'WIP', label: 'WIP' },
        { value: 'Completed', label: 'Completed' },
        { value: 'Cancelled', label: 'Cancelled' },
        { value: 'Reopened', label: 'Reopened' },
        { value: 'Rejected', label: 'Rejected' },
    ];
     const categoryOptions = [
         { value: '5S NC', label: '5S NC' },
         { value: 'Suggestion', label: 'Suggestion' },
         { value: 'Corporate NC', label: 'Corporate NC' },
         { value: 'EHS NC', label: 'EHS NC' },
         { value: 'Marketing', label: 'Marketing' },
     ];
      const fromTeamOptions = [
          { value: 'LL-Pune', label: 'LL-Pune' },
          { value: 'LL-Mumbai', label: 'LL-Mumbai' },
          { value: 'LL-LogicAb', label: 'LL-LogicAb' },
      ];
       const toTeamOptions = [
           { value: 'LA-Gujrat', label: 'LA-Gujrat' },
           { value: 'LA-Noida', label: 'LA-Noida' },
           { value: 'LA-Gurugram', label: 'LA-Gurugram' },
       ];
        const employeeOptions = [
            { value: 'Rohit Bhujbal', label: 'Rohit Bhujbal' },
            { value: 'Rohit Kundalwal', label: 'Rohit Kundalwal' },
            { value: 'Saurabh Shinde', label: 'Saurabh Shinde' },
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

        if (!formData.fromDate.trim()) {
            newErrors.fromDate = 'From Date cannot be blank.';
            valid = false;
        }
        if (!formData.toDate.trim()) {
            newErrors.toDate = 'To Date cannot be blank.';
            valid = false;
        }
        if (!valid) {
            setErrors(newErrors);
            return;
        }

        let existingData =
            JSON.parse(localStorage.getItem('plantsFormData')) || [];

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

        localStorage.setItem('plantsFormData', JSON.stringify(existingData));
        setFormData({});
        navigate('/plants');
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
                            <div className='row g-3 align-items-start'>
                                {/* Left Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Category
                                        </label>
                                        <Select
                                            className='font-size-13'
                                            options={categoryOptions}
                                            value={categoryOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.category
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'category',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Category'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Status
                                        </label>
                                        <Select
                                            className='font-size-13'
                                            options={statusOptions}
                                            value={statusOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.status
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'status',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Status'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            From Date{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='date'
                                            name='fromDate'
                                            placeholder='Enter From Date '
                                            className={`form-control font-size-13 ${
                                                errors.fromDate
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.fromDate}
                                            onChange={handleChange}
                                        />
                                        {errors.fromDate && (
                                            <div className='invalid-feedback'>
                                                {errors.fromDate}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            To Date{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='date'
                                            name='toDate'
                                            placeholder='Enter To Date'
                                            className={`form-control font-size-13 ${
                                                errors.toDate
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.toDate}
                                            onChange={handleChange}
                                        />
                                        {errors.toDate && (
                                            <div className='invalid-feedback'>
                                                {errors.toDate}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            From Team
                                        </label>
                                        <Select
                                            className='font-size-13'
                                            options={fromTeamOptions}
                                            value={fromTeamOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.fromTeam
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'fromTeam',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select From Team'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            To Team
                                        </label>
                                        <Select
                                            className='font-size-13'
                                            options={toTeamOptions}
                                            value={toTeamOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.toTeam
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'toTeam',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select To Team'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Employee
                                        </label>
                                        <Select
                                            className='font-size-13'
                                            options={employeeOptions}
                                            value={employeeOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.employee
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'employee',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Employee'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className='mt-3'>
                                <button
                                    type='submit'
                                    className='btn btn-primary'
                                    style={{ width: '100px', fontSize: '13px' }}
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

export default TaskManagementReport;
