import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import MenusOptionsList from './ManusOptionList';
import useFetchList from '../../../../utils/useFetchList';

const MenuAccessMaster = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        userName: '',
    });
    const [errors, setErrors] = useState({});
    const [usersOptions, setUsersOptions] = useState([]);
    const [showMenuOptions, setShowMenuOptions] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('selectedUserData')) || [];
        const foundCustomer = storedData.find(
            (customer) => customer.id === parseInt(id)
        );

        if (foundCustomer) {
            setFormData(foundCustomer);
        }
    }, [id]);

     const payload = {
            modelName: "user_masters",
            schema: "public",
        }
        const { data: usersData } = useFetchList("/getRecords", payload);
        useEffect(() => {
            if (usersData) {
                const options = usersData.map((user) => ({
                    value: user.id,
                    label: `${user.first_name} ${user.last_name}`,
                }));
                setUsersOptions(options);
            }
        }, [usersData]);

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

        if (!String(formData.userName).trim()) {
            newErrors.userName = 'User Name cannnot be blank.';
            valid = false;
        }

        if (!valid) {
            setErrors(newErrors);
            return;
        }

        let existingData =
            JSON.parse(localStorage.getItem('selectedUserData')) || [];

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

        localStorage.setItem(
            'selectedUserData',
            JSON.stringify(existingData)
        );
        setFormData({
            userName:'',
        });
        //  navigate('/menu-access-masters/menus-access-list');
         setShowMenuOptions(true);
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
                                <div className='col-12 col-md-6'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            User Name{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            className={`font-size-13 ${
                                                errors.userName
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            options={usersOptions}
                                            value={usersOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    formData.userName
                                            )}
                                            onChange={(selectedOption) =>
                                                handleChange({
                                                    target: {
                                                        name: 'userName',
                                                        value: selectedOption
                                                            ? selectedOption.value
                                                            : '',
                                                    },
                                                })
                                            }
                                            placeholder='Select User Name'
                                            isSearchable
                                            isClearable
                                            onMenuOpen={() => {}}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor: errors.userName
                                                        ? '#dee2e6'
                                                        : base.borderColor,
                                                    boxShadow: errors.userName
                                                        ? '0 0 0 0.5px red'
                                                        : base.boxShadow,
                                                    '&:hover': {
                                                        borderColor:
                                                            errors.userName
                                                                ? '#dee2e6'
                                                                : base.borderColor,
                                                    },
                                                }),
                                            }}
                                        />
                                        {errors.userName && (
                                            <div className='invalid-feedback'>
                                                {errors.userName}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className='col-6 mt-3 mb-2'>
                                    <button
                                        type='submit'
                                        className='btn btn-primary'
                                        style={{
                                            width: '80px',
                                            fontSize: '13px',
                                        }}
                                    >
                                        {id ? 'Update' : 'Go'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {showMenuOptions && <MenusOptionsList />}
        </>
    );
};

export default MenuAccessMaster;
