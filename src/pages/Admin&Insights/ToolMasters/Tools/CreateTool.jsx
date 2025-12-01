import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';

const CreateTool = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        plantName: '',
        toolCategory: '',
        toolSubCategory: '',
        toolName: '',
        toolMake: '',
        toolModel: '',
        toolSerialNumber: '',
        dateOfManufacturing: '',
        dateOfInstallation: '',
        abbreviation: '',
        location: '',
        capacity: '',
        warrantyAMCFromDate: '',
        warrantyAMCToDate: '',
        purchaseCost: '',
        toolSetupTime: '',
        AMCCost: '',
        AMCVendor: '',
         isAMCApplicable: '',
        isActive: true,
    });
    const initialItemFields = {
        toolSpecifications : '',
        description: '',
    };
      const [itemDetails, setItemDetails] = useState([]);
    const [toolCategories, setToolCategories] = useState([]);
     const [toolSubCategories, setToolSubCategories] = useState([]);
      const [plantOptions, setPlantOptions] = useState([]);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
         const plants =
             JSON.parse(localStorage.getItem('plantsFormData')) || [];
         const options = plants.map((plant) => ({
             value: plant.plantName, 
             label: plant.plantName, 
         }));

         setPlantOptions(options);
         const categories =
             JSON.parse(localStorage.getItem('toolCategoryData')) || [];
              const categoryoptions = categories.map((category) => ({
                  value: category.toolCategory, 
                  label: category.toolCategory, 
              }));
         setToolCategories(categoryoptions);
         const subcategories =
             JSON.parse(localStorage.getItem('toolSubcategoryData')) || [];
              const subcategoryoptions = subcategories.map((category) => ({
                  value: category.toolSubcategory,
                  label: category.toolSubcategory,
              }));
         setToolSubCategories(subcategoryoptions);
        const storedData =
            JSON.parse(localStorage.getItem('toolsFormData')) || [];
        const foundCustomer = storedData.find(
            (customer) => customer.id === parseInt(id)
        );

        if (foundCustomer) {
            setFormData(foundCustomer);
        }
         if (foundCustomer) {
             setItemDetails(foundCustomer.itemDetails || []);
         }
    }, [id]);
       const handleAddItem = () => {
           setItemDetails([...itemDetails, initialItemFields]);
       };
       const handleItemChange = (index, field, value) => {
           setItemDetails((prevContacts) =>
               prevContacts.map((contact, i) =>
                   i === index ? { ...contact, [field]: value } : contact
               )
           );

           setErrors((prev) => ({
               ...prev,
               [`itemDetails.${index}.${field}`]: value.trim()
                   ? ''
                   : prev[`itemDetails.${index}.${field}`],
           }));
       };
const handleRemoveItem = (index) => {
    const updatedContacts = itemDetails.filter((_, i) => i !== index);
    setItemDetails(updatedContacts);
    setErrors({});
};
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

    const handleFormSubmit = (e) => {
        e.preventDefault();
        let newErrors = {};
        let valid = true;

        if (!formData.plantName.trim()) {
            newErrors.plantName = 'Plant cannot be blank.';
            valid = false;
        }
        if (!formData.toolCategory.trim()) {
            newErrors.toolCategory = ' Tool Category be blank.';
            valid = false;
        }
        if (!formData.toolSubCategory.trim()) {
            newErrors.toolSubCategory = 'Tool SubCategory cannot be blank.';
            valid = false;
        }
         if (!formData.toolName.trim()) {
             newErrors.toolName = 'Tool Name cannot be blank.';
             valid = false;
         }
          itemDetails.forEach((contact, index) => {
              if (!contact.toolSpecifications.trim()) {
                  newErrors[`itemDetails.${index}.toolSpecifications`] =
                      'Tool Specifications cannot be blank.';
                  valid = false;
              }
                if (!contact.description.trim()) {
                    newErrors[`itemDetails.${index}.description`] =
                        'Description cannot be blank.';
                    valid = false;
                }
          });

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        let existingData =
            JSON.parse(localStorage.getItem('toolsFormData')) || [];

        if (id) {
            existingData = existingData.map((customer) =>
                customer.id === parseInt(id)
                    ? { ...customer, ...formData,itemDetails }
                    : customer
            );
        } else {
            const newEntry = {
                id: existingData.length + 1,
                ...formData,
                itemDetails,
            };
            existingData.push(newEntry);
        }

        localStorage.setItem('toolsFormData', JSON.stringify(existingData));
        setFormData({});
        navigate('/tools');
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
                            <div className='row g-5 align-items-start'>
                                {/* Left Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Plant Name{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.plantName
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            options={plantOptions}
                                            value={plantOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.plantName
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'plantName',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Plant Name'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.plantName
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow: errors.plantName
                                                        ? '0 0 0 0.5px red'
                                                        : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.plantName
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.plantName && (
                                            <div className='invalid-feedback'>
                                                {errors.plantName}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Tool Category{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.toolCategory
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            options={toolCategories}
                                            value={toolCategories.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.toolCategory
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'toolCategory',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Tool Category'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.toolCategory
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.toolCategory
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.toolCategory
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.toolCategory && (
                                            <div className='invalid-feedback'>
                                                {errors.toolCategory}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Tool Sub Category{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.toolSubCategory
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            options={toolSubCategories}
                                            value={toolSubCategories.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.toolSubCategory
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'toolSubCategory',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select Tool SubCategory'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor:
                                                        errors.toolSubCategory
                                                            ? '#dee2e6'
                                                            : base.borderColor,
                                                    boxShadow:
                                                        errors.toolSubCategory
                                                            ? '0 0 0 0.5px red'
                                                            : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.toolSubCategory
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.toolSubCategory && (
                                            <div className='invalid-feedback'>
                                                {errors.toolSubCategory}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Tool Name{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='toolName'
                                            placeholder='Enter Tool Name'
                                            className={`form-control font-size-13 ${
                                                errors.toolName
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.toolName}
                                            onChange={handleChange}
                                        />
                                        {errors.toolName && (
                                            <div className='invalid-feedback'>
                                                {errors.toolName}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Tool Make
                                        </label>
                                        <input
                                            type='text'
                                            name='toolMake'
                                            placeholder='Enter Tool Make'
                                            className={`form-control font-size-13`}
                                            value={formData.toolMake}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Tool Model
                                        </label>
                                        <input
                                            type='text'
                                            name='toolModel'
                                            placeholder='Enter Tool Model'
                                            className={`form-control font-size-13`}
                                            value={formData.toolModel}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Tool Serial Number
                                        </label>
                                        <input
                                            type='text'
                                            name='toolSerialNumber'
                                            placeholder='Enter Tool Serial Number'
                                            className={`form-control font-size-13`}
                                            value={formData.toolSerialNumber}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Date Of Manufacturing
                                        </label>
                                        <input
                                            type='date'
                                            name='dateOfManufacturing'
                                            placeholder='Enter Date Of Manufacturing'
                                            className={`form-control font-size-13`}
                                            value={formData.dateOfManufacturing}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Date Of Installation
                                        </label>
                                        <input
                                            type='date'
                                            name='dateOfInstallation'
                                            placeholder='Enter Date Of Installation'
                                            className={`form-control font-size-13`}
                                            value={formData.dateOfInstallation}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Abbreviation
                                        </label>
                                        <input
                                            type='text'
                                            name='abbreviation'
                                            placeholder='Enter Tool Model'
                                            className={`form-control font-size-13`}
                                            value={formData.abbreviation}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Location{' '}
                                        </label>
                                        <input
                                            type='text'
                                            name='location'
                                            placeholder='Enter Location'
                                            className={`form-control font-size-13 ${
                                                errors.location
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.location}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Capacity{' '}
                                        </label>
                                        <input
                                            type='text'
                                            name='capacity'
                                            placeholder='Enter Capacity'
                                            className={`form-control font-size-13 ${
                                                errors.capacity
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.capacity}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Warranty AMC From Date{' '}
                                        </label>
                                        <input
                                            type='date'
                                            name='warrantyAMCFromDate'
                                            placeholder='Enter Warranty AMC From Date'
                                            className={`form-control font-size-13 ${
                                                errors.warrantyAMCFromDate
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.warrantyAMCFromDate}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Warranty AMC To Date{' '}
                                        </label>
                                        <input
                                            type='date'
                                            name='warrantyAMCToDate'
                                            placeholder='Enter Warranty AMC To Date'
                                            className={`form-control font-size-13 ${
                                                errors.warrantyAMCToDate
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.warrantyAMCToDate}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Purchase Cost{' '}
                                        </label>
                                        <input
                                            type='text'
                                            name='purchaseCost'
                                            placeholder='Enter Purchase Cost'
                                            className={`form-control font-size-13 ${
                                                errors.purchaseCost
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.purchaseCost}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Tool Setup Time (In Mins.){' '}
                                        </label>
                                        <input
                                            type='text'
                                            name='toolSetupTime'
                                            placeholder='Enter Tool Setup Time'
                                            className={`form-control font-size-13 ${
                                                errors.toolSetupTime
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.toolSetupTime}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            AMC Cost{' '}
                                        </label>
                                        <input
                                            type='text'
                                            name='AMCCost'
                                            placeholder='Enter AMC Cost'
                                            className={`form-control font-size-13 ${
                                                errors.AMCCost
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.AMCCost}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            AMC Vendor{' '}
                                        </label>
                                        <input
                                            type='text'
                                            name='AMCVendor'
                                            placeholder='Enter AMC Vendor'
                                            className={`form-control font-size-13 ${
                                                errors.AMCVendor
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.AMCVendor}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3 d-flex align-items-center'>
                                        <div className='form-check form-switch'>
                                            <input
                                                className='form-check-input'
                                                name='isAMCApplicable'
                                                type='checkbox'
                                                checked={
                                                    formData.isAMCApplicable
                                                }
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <label className='form-label me-2 custom-label'>
                                            Is AMC Applicable
                                        </label>
                                    </div>
                                    <div className='mb-3 d-flex align-items-center'>
                                        <div className='form-check form-switch'>
                                            <input
                                                className='form-check-input'
                                                name='isActive'
                                                type='checkbox'
                                                checked={formData.isActive}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <label className='form-label me-2 custom-label'>
                                            Is Active
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className='mt-3'>
                                <button
                                    type='button'
                                    onClick={handleAddItem}
                                    //   variant='primary'
                                    class='btn btn-primary mb-3'
                                    style={{
                                        width: '162px',
                                        height: '38px',
                                        fontSize: '13px',
                                    }}
                                >
                                    Add Item
                                </button>
                                <div className='table-container'>
                                    <table
                                        class='table table-striped table-bordered table-hover custom-table'
                                        style={{ overflowX: 'auto' }}
                                    >
                                        <thead>
                                            <tr>
                                                <th>
                                                    Tool Specifications
                                                    <span className='text-danger ms-1'>
                                                        *
                                                    </span>
                                                </th>
                                                <th>
                                                    Description
                                                    <span className='text-danger ms-1'>
                                                        *
                                                    </span>
                                                </th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {itemDetails.map(
                                                (contact, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <input
                                                                type='text'
                                                                className={`form-control ${
                                                                    errors[
                                                                        `itemDetails.${index}.toolSpecifications`
                                                                    ]
                                                                        ? 'is-invalid'
                                                                        : ''
                                                                }`}
                                                                value={
                                                                    contact.toolSpecifications
                                                                }
                                                                onChange={(e) =>
                                                                    handleItemChange(
                                                                        index,
                                                                        'toolSpecifications',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors[
                                                                `itemDetails.${index}.toolSpecifications`
                                                            ] && (
                                                                <div className='invalid-feedback'>
                                                                    {
                                                                        errors[
                                                                            `itemDetails.${index}.toolSpecifications`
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
                                                                        `itemDetails.${index}.description`
                                                                    ]
                                                                        ? 'is-invalid'
                                                                        : ''
                                                                }`}
                                                                value={
                                                                    contact.description
                                                                }
                                                                onChange={(e) =>
                                                                    handleItemChange(
                                                                        index,
                                                                        'description',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors[
                                                                `itemDetails.${index}.description`
                                                            ] && (
                                                                <div className='invalid-feedback'>
                                                                    {
                                                                        errors[
                                                                            `itemDetails.${index}.description`
                                                                        ]
                                                                    }
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <button
                                                                class='btn btn-danger btn-sm'
                                                                onClick={() =>
                                                                    handleRemoveItem(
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

export default CreateTool;
