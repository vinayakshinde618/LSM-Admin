import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import useFetchList from '../../../../utils/useFetchList';
import useFetchById from '../../../../utils/useFetchById';
import { toast } from 'react-toastify';
import { saveRecords } from '../../../../services/api.service';

const CreateQualityChecklist = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        qachecklistType: '',
        qa_checklist_name: '',
        description: '',
        is_active: true,
    });
    const [errors, setErrors] = useState({});
    const [qachecklistTypeOptions, setQAchecklistTypeOptions] = useState([]);
    const navigate = useNavigate();

    const payload = {
        modelName: "qa_checklist_type_masters",
        schema: "public",
    }
    const { data: qachecklistTypeData } = useFetchList("/getRecords", payload);
    useEffect(() => {
        if (qachecklistTypeData) {
            const options = qachecklistTypeData.map((category) => ({
                value: category.id,
                label: category.qa_checklist_type_name,
            }));
            setQAchecklistTypeOptions(options);
        }
    }, [qachecklistTypeData]);

    const editpagePayload = {
        modelName: "qa_checklist_masters",
        schema: "public",
        whereCondition: { id: parseInt(id) }
    };

    const { data: qaCheckListData, loading, error } = useFetchById("/getRecords", editpagePayload);

    useEffect(() => {
        if (qaCheckListData && Array.isArray(qaCheckListData) && qaCheckListData.length > 0) {
            const qaList = qaCheckListData[0]; // Extract the first object from the array

            setFormData({
                qachecklistType: qaList.qa_checklist_type_id || "",
                qa_checklist_name: qaList.qa_checklist_name || "",
                description: qaList.description || "",
                is_active: qaList.is_active === "Active",
            });
        }
    }, [qaCheckListData]);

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

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        let newErrors = {};
        let valid = true;

        if (!String(formData.qachecklistType).trim()) {
            newErrors.qachecklistType =
                'Checklist Type cannnot be blank.';
            valid = false;
        }
        if (!formData.qa_checklist_name.trim()) {
            newErrors.qa_checklist_name = 'Checklist Name cannnot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        const payload = {
            modelName: "qa_checklist_masters",
            schema: "public",
            inputData: {
                organization_id: 1,
                qa_checklist_type_id: formData.qachecklistType,
                qa_checklist_name: formData.qa_checklist_name,
                description: formData.description,
                is_active: formData.is_active ? "Active" : "Inactive", // Ensure correct values
                created_by: 1,
                updated_by: 1,
            },
        };
        try {
            let response;
            let action = id ? "updated" : "created";
            let successMessage = `Quality Checklist ${action} successfully!`;

            if (id) {
                payload.id = parseInt(id); // Include id for updates
            }
            response = await saveRecords(payload, "/updaterelationaldata");

            if (response?.code == 0) {
                toast.error(response.message || "Validation error occurred!", { position: "top-right" });
                return;
            }

            toast.success(successMessage, { position: "top-right" });

            setFormData({}); // Reset form data
            navigate("/quality-checlists"); // Redirect to listing page

        } catch (error) {
            toast.error("Something went wrong. Please try again.", { position: "top-right" });
        }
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
                                        <label
                                            htmlFor='qa_checklist_name'
                                            className='form-label custom-label'
                                        >
                                            Checklist Name{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='qa_checklist_name'
                                            placeholder='Enter Checklist Name'
                                            className={`form-control font-size-13 ${errors.qa_checklist_name
                                                    ? 'is-invalid'
                                                    : ''
                                                }`}
                                            value={formData.qa_checklist_name}
                                            onChange={handleChange}
                                        />
                                        {errors.qa_checklist_name && (
                                            <div className='invalid-feedback'>
                                                {errors.qa_checklist_name}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Checklist Type{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${errors.qachecklistType
                                                    ? 'is-invalid'
                                                    : ''
                                                }`}
                                            options={qachecklistTypeOptions}
                                            value={qachecklistTypeOptions?.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.qachecklistType
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'qachecklistType',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Checklist Type'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => { }}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.qachecklistType
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.qachecklistType
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.qachecklistType
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.qachecklistType && (
                                            <div className='invalid-feedback'>
                                                {errors.qachecklistType}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Description
                                        </label>
                                        <textarea
                                            className={`form-control font-size-13`}
                                            name='description'
                                            value={formData.description || ''}
                                            onChange={handleChange}
                                            placeholder='Enter Description'
                                        />
                                    </div>

                                    <div className='mb-3 d-flex align-items-center'>
                                        <div className='form-check form-switch'>
                                            <input
                                                className='form-check-input'
                                                name='is_active'
                                                type='checkbox'
                                                checked={formData.is_active}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <label className='form-label me-2 custom-label'>
                                            Status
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

export default CreateQualityChecklist;
