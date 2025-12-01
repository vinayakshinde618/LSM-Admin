import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import useFetchList from '../../../../utils/useFetchList';
import useFetchById from '../../../../utils/useFetchById';
import { saveRecords } from '../../../../services/api.service';
import { toast } from 'react-toastify';

const CreateItemDocument = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        itemName: '',
        title: '',
        url: '',
        is_active: true,
    });
    const [errors, setErrors] = useState({});
    const [itemOptions, setItemOptions] = useState([]);
    const navigate = useNavigate();

    const payload = {
        modelName: "item_masters",
        schema: "public",
    }
    const { data: itemsData } = useFetchList("/getRecords", payload);
    useEffect(() => {
        if (itemsData) {
            const options = itemsData.map((category) => ({
                value: category.id,
                label: category.item_name,
            }));
            setItemOptions(options);
        }
    }, [itemsData]);


    const editpagePayload = {
        modelName: "item_documents",
        schema: "public",
        whereCondition: { id: parseInt(id) }
    };

    const { data: itemDocumentData, loading, error } = useFetchById("/getRecords", editpagePayload);

    useEffect(() => {
        if (itemDocumentData && Array.isArray(itemDocumentData) && itemDocumentData.length > 0) {
            const item = itemDocumentData[0]; // Extract the first object from the array

            setFormData({
                itemName: item.item_id || "",
                title: item.title || "",
                url: item.description || "",
                is_active: item.is_active === "Active",
            });
        }
    }, [itemDocumentData]);


    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        if (type === 'file' && files.length > 0) {
            const file = files[0];
            const reader = new FileReader();

            reader.onloadend = () => {
                setFormData((prev) => ({
                    ...prev,
                    url: reader.result, // Store Base64 string
                }));
            };

            reader.readAsDataURL(file); // Convert file to Base64
        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value,
            }));
        }

        setErrors((prev) => ({
            ...prev,
            [name]: '',
        }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        let newErrors = {};
        let valid = true;

        if (!String(formData.itemName).trim()) {
            newErrors.itemName = 'Item cannnot be blank.';
            valid = false;
        }
        if (!formData.title.trim()) {
            newErrors.title = 'Title cannnot be blank.';
            valid = false;
        }
        //   if (!formData.url.trim()) {
        //       newErrors.url = 'Upload File cannnot be blank.';
        //       valid = false;
        //   }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        const payload = {
            modelName: "item_documents",
            schema: "public",
            inputData: {
                organization_id: 1,
                item_id: formData.itemName,
                title: formData.title,
                url: formData.url,
                is_active: formData.is_active ? "Active" : "Inactive", // Ensure correct values
                created_by: 1,
                updated_by: 1,
            },
        };
        try {
            let response;
            let action = id ? "updated" : "created";
            let successMessage = `Item Document ${action} successfully!`;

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
            navigate("/item-design-documents"); // Redirect to listing page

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
                                            Item{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${errors.itemName
                                                    ? 'is-invalid'
                                                    : ''
                                                }`}
                                            options={itemOptions}
                                            value={itemOptions?.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.itemName
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'itemName',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Item'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => { }}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor: errors.itemName
                                                        ? '#dee2e6'
                                                        : base.borderColor,
                                                    boxShadow: errors.itemName
                                                        ? '0 0 0 0.5px red'
                                                        : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.itemName
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.itemName && (
                                            <div className='invalid-feedback'>
                                                {errors.itemName}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label
                                            htmlFor='role'
                                            className='form-label custom-label'
                                        >
                                            Title{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='title'
                                            placeholder='Enter Title'
                                            className={`form-control font-size-13 ${errors.title ? 'is-invalid' : ''
                                                }`}
                                            value={formData.title}
                                            onChange={handleChange}
                                        />
                                        {errors.title && (
                                            <div className='invalid-feedback'>
                                                {errors.title}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Upload File
                                        </label>
                                        <input
                                            type='file'
                                            name='url'
                                            placeholder='Enter Title'
                                            className={`form-control font-size-13 ${errors.url
                                                    ? 'is-invalid'
                                                    : ''
                                                }`}
                                            //value={formData.url}
                                            onChange={handleChange}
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

export default CreateItemDocument;
