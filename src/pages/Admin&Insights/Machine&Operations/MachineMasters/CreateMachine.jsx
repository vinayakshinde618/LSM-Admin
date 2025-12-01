import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import { saveRecords } from '../../../../services/api.service';
import useFetchById from '../../../../utils/useFetchById';
import { toast } from 'react-toastify';
import DateApiFormat from "../../../../utils/DateApiFormat";
const CreateMachine = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        machine_name: '',
        machine_make: '',
        machine_model: '',
        serial_number: '',
        manufacturing_date: '',
        installation_date: '',
        warranty_amc_from_date: '',
        warranty_amc_to_date: '',
        purchase_cost: '',
        amc_cost: '',
        amc_vendor: '',
        is_active: true,
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('machineFormData')) || [];
        const foundCustomer = storedData.find(
            (customer) => customer.id === parseInt(id)
        );

        if (foundCustomer) {
            setFormData(foundCustomer);
        }
    }, [id]);
    const payload = {
        modelName: "machine_masters",
        schema: "public",
        whereCondition: {
            id: parseInt(id)
        },
        relations: [
            {
                module: "organization_masters",
                moduleAs: "organization"
            },
            {
                module: "user_masters",
                moduleAs: "createdBy"
            },
            {
                module: "user_masters",
                moduleAs: "updatedBy"
            }
        ]
    };
        
        const { data: machinesData, loading, error } = useFetchById("/getRecords", payload);
    
        useEffect(() => {
            if (machinesData && Array.isArray(machinesData) && machinesData.length > 0) {
                const machine = machinesData[0]; // Extract the first object from the array
                setFormData({
                    machine_name: machine.machine_name,
                machine_make: machine.machine_make,
                machine_model: machine.machine_model,
                serial_number: machine.serial_number,
                manufacturing_date: DateApiFormat(machine.manufacturing_date),
                installation_date: DateApiFormat(machine.installation_date),
                warranty_amc_from_date: DateApiFormat(machine.warranty_amc_from_date),
                warranty_amc_to_date: DateApiFormat(machine.warranty_amc_to_date),
                purchase_cost: machine.purchase_cost,
                amc_cost: machine.amc_cost,
                amc_vendor: machine.amc_vendor,
                is_active: machine.is_active === "Active", // Convert to boolean
                });
            }
        }, [machinesData]);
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

        if (!formData.machine_name.trim()) {
            newErrors.machine_name = 'Machine Name cannot be blank.';
            valid = false;
        }
        if (!formData.machine_make.trim()) {
            newErrors.machine_make = 'Machine Make be blank.';
            valid = false;
        }
        if (!formData.machine_model.trim()) {
            newErrors.machine_model = 'Machine Model cannot be blank.';
            valid = false;
        }
        if (!formData.serial_number.trim()) {
            newErrors.serial_number =
                'Machine Serial Number cannot be blank.';
            valid = false;
        }
        if (!valid) {
            setErrors(newErrors);
            return;
        }
        const payload = {
            modelName: "machine_masters",
            schema: "public",
            inputData: {
                organization_id: 1, // static
                machine_name: formData.machine_name,
                machine_make: formData.machine_make,
                machine_model: formData.machine_model,
                serial_number: formData.serial_number,
                manufacturing_date: formData.manufacturing_date,
                installation_date: formData.installation_date,
                warranty_amc_from_date: formData.warranty_amc_from_date,
                warranty_amc_to_date: formData.warranty_amc_to_date,
                purchase_cost: formData.purchase_cost,
                amc_cost: formData.amc_cost,
                amc_vendor: formData.amc_vendor,
                created_by: 1, // static
                updated_by: 1, // static
                is_active: formData.is_active ? "Active" : "Inactive",
            },
        };
        try {
            let response;
            let action = id ? "updated" : "created";
            let successMessage = `Machine ${action} successfully!`;
    
            if (id) {
                payload.id = parseInt(id); // Include id for updates
            }
            response = await saveRecords(payload, "/updaterelationaldata");
    
            console.log("API Response:", response);
    
            if (response?.code == 0) {
                toast.error(response.message || "Validation error occurred!", { position: "top-right" });
                return;
            }
    
            toast.success(successMessage, { position: "top-right" });
    
            setFormData({}); // Reset form data
            navigate("/machine-masters"); // Redirect to listing page
    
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
                            <div className='row g-5 align-items-start'>
                                {/* Left Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Machine Name{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='machine_name'
                                            placeholder='Enter Machine Name'
                                            className={`form-control font-size-13 ${
                                                errors.machine_name
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.machine_name}
                                            onChange={handleChange}
                                        />
                                        {errors.machine_name && (
                                            <div className='invalid-feedback'>
                                                {errors.machine_name}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Machine Make{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='machine_make'
                                            placeholder='Enter Machine Make'
                                            className={`form-control font-size-13 ${
                                                errors.machine_make
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.machine_make}
                                            onChange={handleChange}
                                        />
                                        {errors.machine_make && (
                                            <div className='invalid-feedback'>
                                                {errors.machine_make}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Machine Model{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='machine_model'
                                            placeholder='Enter Machine Model'
                                            className={`form-control font-size-13 ${
                                                errors.machine_model
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.machine_model}
                                            onChange={handleChange}
                                        />
                                        {errors.machine_model && (
                                            <div className='invalid-feedback'>
                                                {errors.machine_model}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Machine Serial Number{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            name='serial_number'
                                            placeholder='Enter Machine Serial Number'
                                            className={`form-control font-size-13 ${
                                                errors.serial_number
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.serial_number}
                                            onChange={handleChange}
                                        />
                                        {errors.serial_number && (
                                            <div className='invalid-feedback'>
                                                {errors.serial_number}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Date Of Manufacturing
                                        </label>
                                        <input
                                            type='date'
                                            name='manufacturing_date'
                                            placeholder='Enter Date Of Manufacturing'
                                            className={`form-control font-size-13`}
                                            value={formData.manufacturing_date}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Date Of Installation
                                        </label>
                                        <input
                                            type='date'
                                            name='installation_date'
                                            placeholder='Enter Date Of Installation'
                                            className={`form-control font-size-13`}
                                            value={formData.installation_date}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className='col-12 col-sm-6 d-flex flex-column'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Warranty AMC From Date{' '}
                                        </label>
                                        <input
                                            type='date'
                                            name='warranty_amc_from_date'
                                            placeholder='Enter Warranty AMC From Date'
                                            className={`form-control font-size-13 ${
                                                errors.warranty_amc_from_date
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.warranty_amc_from_date}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Warranty AMC To Date{' '}
                                        </label>
                                        <input
                                            type='date'
                                            name='warranty_amc_to_date'
                                            placeholder='Enter Warranty AMC To Date'
                                            className={`form-control font-size-13 ${
                                                errors.warranty_amc_to_date
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.warranty_amc_to_date}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Purchase Cost{' '}
                                        </label>
                                        <input
                                            type='text'
                                            name='purchase_cost'
                                            placeholder='Enter Purchase Cost'
                                            className={`form-control font-size-13 ${
                                                errors.purchase_cost
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.purchase_cost}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            AMC Cost{' '}
                                        </label>
                                        <input
                                            type='text'
                                            name='amc_cost'
                                            placeholder='Enter AMC Cost'
                                            className={`form-control font-size-13 ${
                                                errors.amc_cost
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.amc_cost}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            AMC Vendor{' '}
                                        </label>
                                        <input
                                            type='text'
                                            name='amc_vendor'
                                            placeholder='Enter AMC Vendor'
                                            className={`form-control font-size-13 ${
                                                errors.amc_vendor
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            value={formData.amc_vendor}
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
                                            Is Active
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

export default CreateMachine;
