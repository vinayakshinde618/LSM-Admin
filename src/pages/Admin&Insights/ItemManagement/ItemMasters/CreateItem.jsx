import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import useFetchList from '../../../../utils/useFetchList';
import useFetchById from '../../../../utils/useFetchById';
import { saveRecords } from '../../../../services/api.service';
import { toast } from 'react-toastify';
const CreateItem = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        itemCategory: '',
        drawing_no: '',
        material: '',
        size: '',
        item_name: '',
        description: '',
        is_active: true,
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const [itemCategoryOptions, setItemCategoryOptions] = useState([]);

    //item Category Options 
    const itemcategoryPayload = {
        modelName: "item_category_masters",
        schema: "public",
    }
    const { data: itemCategoryData } = useFetchList("/getRecords", itemcategoryPayload);
    useEffect(() => {
        if (itemCategoryData) {
            const options = itemCategoryData.map((category) => ({
                value: category.id,
                label: category.item_category_name,
            }));
            setItemCategoryOptions(options);
        }
    }, [itemCategoryData]);

//fetch data for Edit page 
    const payload = {
        modelName: "item_masters",
        schema: "public",
        whereCondition: { id: parseInt(id) }
    };

    const { data: itemsData, loading, error } = useFetchById("/getRecords", payload);

    useEffect(() => {
        if (itemsData && Array.isArray(itemsData) && itemsData.length > 0) {
            const item = itemsData[0]; // Extract the first object from the array
            setFormData({
                itemCategory: item.item_category_id || "",
                drawing_no: item.drawing_no || "",
                material: item.material || "",
                size: item.size || "",
                item_name: item.item_name || "",
                description: item.description || "",
                is_active: item.is_active === "Active", // Convert to boolean
            });
        }
    }, [itemsData]);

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
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: value ? '' : prevErrors[name],
        }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        let newErrors = {};
        let valid = true;

        if (!String(formData.itemCategory).trim()) {
            newErrors.itemCategory = 'Item Category cannot be blank.';
            valid = false;
        }
        if (!String(formData.drawing_no).trim()) {
            newErrors.drawing_no = 'Drawing Number cannot be blank.';
            valid = false;
        }
        if (!formData.material.trim()) {
            newErrors.material = 'MAT cannot be blank.';
            valid = false;
        }
        if (!formData.size.trim()) {
            newErrors.size = 'Size cannot be blank.';
            valid = false;
        }
        if (!formData.item_name.trim()) {
            newErrors.item_name = 'Item Name cannot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }
        const payload = {
            modelName: "item_masters",
            schema: "public",
            inputData: {
                organization_id: 1,
                item_category_id: formData.itemCategory,
                item_name: formData.item_name,
                drawing_no: formData.drawing_no,
                description: formData.description,
                material: formData.material,
                size: formData.size,
                is_active: formData.is_active ? "Active" : "Inactive", // Ensure correct values
                created_by: 1,
                updated_by: 1,
            },
        };
        try {
            let response;
            let action = id ? "updated" : "created";
            let successMessage = `Item ${action} successfully!`;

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
            navigate("/item-masters"); // Redirect to listing page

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
                                        <label className='form-label custom-label'>
                                            Item Category{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${errors.itemCategory
                                                ? 'is-invalid'
                                                : ''
                                                }`}
                                            options={itemCategoryOptions}
                                            value={itemCategoryOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.itemCategory
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'itemCategory',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Item Category'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => { }}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.itemCategory
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.itemCategory
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.itemCategory
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.itemCategory && (
                                            <div className='invalid-feedback'>
                                                {errors.itemCategory}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Drawing Number{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='drawing_no'
                                            placeholder='Enter Drawing Number'
                                            className={`form-control font-size-13 ${errors.drawing_no
                                                ? 'is-invalid'
                                                : ''
                                                }`}
                                            value={formData.drawing_no}
                                            onChange={handleChange}
                                        />
                                        {errors.drawing_no && (
                                            <div className='invalid-feedback'>
                                                {errors.drawing_no}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Size{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='size'
                                            placeholder='Enter Size'
                                            className={`form-control font-size-13 ${errors.size ? 'is-invalid' : ''
                                                }`}
                                            value={formData.size}
                                            onChange={handleChange}
                                        />
                                        {errors.size && (
                                            <div className='invalid-feedback'>
                                                {errors.size}
                                            </div>
                                        )}
                                    </div>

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

                                {/* Right Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Item Name{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='item_name'
                                            placeholder='Enter Item Name'
                                            className={`form-control font-size-13 ${errors.item_name
                                                ? 'is-invalid'
                                                : ''
                                                }`}
                                            value={formData.item_name}
                                            onChange={handleChange}
                                        />
                                        {errors.item_name && (
                                            <div className='invalid-feedback'>
                                                {errors.item_name}
                                            </div>
                                        )}
                                    </div>


                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            MAT{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='material'
                                            placeholder='Enter MAT'
                                            className={`form-control font-size-13 ${errors.material ? 'is-invalid' : ''
                                                }`}
                                            value={formData.material}
                                            onChange={handleChange}
                                        />
                                        {errors.material && (
                                            <div className='invalid-feedback'>
                                                {errors.material}
                                            </div>
                                        )}
                                    </div>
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

export default CreateItem;
