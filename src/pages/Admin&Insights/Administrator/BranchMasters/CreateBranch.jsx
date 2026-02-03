import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import { saveRecords } from '../../../../services/api.service';
import useFetchById from '../../../../utils/useFetchById';
import { toast } from 'react-toastify';

const CreateBranch = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        branch_name: '',
        is_active: true,
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const userId = localStorage.getItem("userId");
    const tenantId = localStorage.getItem("tenantId");
    const schema = localStorage.getItem("schema");

    const payload = {
        modelName: "branch_masters",
        schema: schema,
        whereCondition: { id: parseInt(id) }
    };
    
    const { data: branchData, loading, error } = useFetchById("/getRecords", payload);

    useEffect(() => {
        if (branchData && Array.isArray(branchData) && branchData.length > 0) {
            const branch = branchData[0]; // Extract the first object from the array
            setFormData({
                branch_name: branch.branch_name || "",
                is_active: branch.is_active, // Convert to boolean
            });
        }
    }, [branchData]);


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
        
            if (!formData.branch_name.trim()) {
                newErrors.branch_name = 'Branch cannot be blank.';
                valid = false;
            }
        
            if (!valid) {
                setErrors(newErrors);
                return;
            }
        
            const payload = {
                modelName: "branch_masters",
                schema: schema,
                inputData: {
                    branch_name: formData.branch_name,
                    is_active: formData.is_active, // Ensure correct values
                    tenant_id: tenantId,
                    created_by: userId,
                    updated_by: userId,
                },
            }; 
            try {
                let response;
                let action = id ? "updated" : "created"; // Determine action type
                let successMessage = `Branch ${action} successfully!`;
                if (id) {
                    payload.id = parseInt(id);
                    response = await saveRecords(payload, "/updaterelationaldata");
                } else {
                    response = await saveRecords(payload, "/updaterelationaldata");
                }
        
                // Check if API call was successful
                if (response?.code == 0) {
                    toast.error(response.message || "Validation error occurred!", { position: "top-right" });
                    return; // Stay on the same page if validation fails
                }
                toast.success(successMessage, { position: "top-right" });
                setFormData({ branch_name: "", is_active: false });
                navigate("/branch-masters");
            } catch (error) {
                console.error("Error submitting form:", error);
                toast.error(response.message || "Something went wrong. Please try again.", { position: "top-right" });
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
                            <div className='row mb-3 align-items-center'>
                                <div className='col-12 col-sm-6'>
                                    <div className='mb-3'>
                                        <label
                                            htmlFor='branch_name'
                                            className='form-label custom-label'
                                        >
                                            Branch{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='branch_name'
                                            placeholder='Enter Branch'
                                            className={`form-control font-size-13 ${
                                                errors.branch_name
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.branch_name}
                                            onChange={handleChange}
                                        />
                                        {errors.branch_name && (
                                            <div className='invalid-feedback'>
                                                {errors.branch_name}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className='col-12 col-sm-6 d-flex align-items-center'>
                                    <div className='form-check form-switch ms-3'>
                                        <input
                                            type='checkbox'
                                            name='is_active'
                                            className='form-check-input'
                                            id='is_active'
                                            checked={formData.is_active}
                                            onChange={handleChange}
                                        />
                                        <label
                                            htmlFor='is_active'
                                            className='form-check-label ms-2'
                                        >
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

export default CreateBranch;
