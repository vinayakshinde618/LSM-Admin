import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';

const ToolsList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('toolsFormData')) || [];
        setData(storedData);
    }, []);

    const columns = [
        {
            key: 'toolName',
            label: 'Tool Name',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>{row.toolName}</span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(`/tools/view-tool/${row.id}`); // Navigate with ID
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
                                navigate(`/tools/update-tool/${row.id}`); // Navigate with ID
                            }}
                        >
                            Edit
                        </a>
                    </div>
                </div>
            ),
        },
        {
            key: 'toolSubCategory',
            label: 'Tool Sub Category',
        },
        {
            key: 'abbreviation',
            label: 'Abbreviation',
        },
        {
            key: 'toolMake',
            label: 'Tool Make',
        },
        {
            key: 'toolModel',
            label: 'Tool Model',
        },
        {
            key: 'toolSerialNumber',
            label: 'Tool Serial Number',
        },
        {
            key: 'isActive',
            label: 'Is Active',
            render: (row) => (row.isActive ? 'Yes' : 'No'),
        },
    ];
    const filterableColumns = [
        'toolName',
        'toolSubCategory',
        'abbreviation',
        'toolMake',
        'toolModel',
        'toolSerialNumber',
        'isActive',
    ];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() => navigate('/tools/create-tool')}
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Tool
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

export default ToolsList;
