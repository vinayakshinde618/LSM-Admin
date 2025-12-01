import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';

const RolesList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('roleFormData')) || [];
        setData(storedData);
    }, []);
    const columns = [
        {
            key: 'role',
            label: 'Role',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>
                        {row.role}
                    </span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/roles/view-role/${row.id}`
                                ); // Navigate with ID
                            }}
                        >
                            View
                        </a>
                        {'   '}|{'   '}
                        <a
                            href='#edit'
                            className='edit-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(`/roles/update-role/${row.id}`); // Navigate with ID
                            }}
                        >
                            Edit
                        </a>
                    </div>
                </div>
            ),
        },
        {
            key: 'isActive',
            label: 'Is Active',
            render: (row) => (row.isActive ? 'Yes' : 'No'),
        },
    ];
    const filterableColumns = ['role', 'isActive'];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() => navigate('/roles/create-role')}
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Role
                </button>
            </CustomBreadcrumb>
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={true}
                        data={data}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default RolesList;
