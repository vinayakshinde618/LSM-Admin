import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';

const OperationsList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('operationsFormData')) || [];
        setData(storedData);
    }, []);
    const columns = [
        {
            key: 'operation',
            label: 'Operation',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>{row.operation}</span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/operations/view-operation/${row.id}`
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
                                navigate(
                                    `/operations/update-operation/${row.id}`
                                ); // Navigate with ID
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
    const filterableColumns = ['operation', 'isActive'];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() =>
                        navigate(
                            '/operations/create-operation'
                        )
                    }
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Operation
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

export default OperationsList;
