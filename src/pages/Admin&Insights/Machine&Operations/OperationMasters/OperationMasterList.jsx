import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';
import useFetchList from '../../../../utils/useFetchList';

const OperationMasterList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);

    const payload = {
        modelName: "operation_masters",
        schema: "public",
        search: {
            searchKeyword: "",
            field_name: [
                "operation_name",
                "operationType.operation_type",
                "is_active",
            ]
        },
        pagination: {
            page: 1,
            pageSize: 10
        },
        relations: [
            {
                module: "organization_masters",
                moduleAs: "organization"
            },
            {
                module: "operation_type_masters",
                moduleAs: "operationType"
            },
        ]
    };
    
    const { data: operationData, loading, error } = useFetchList("/getRecords", payload);
    const columns = [
        {
            key: 'operation_name',
            label: 'Operation Name',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>
                        {row.operation_name}
                    </span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/operation-masters/view-operation/${row.id}`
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
                                    `/operation-masters/update-operation/${row.id}`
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
            key: 'operation_type',
            label: 'Operation Type',
            render: (row) => row.operationType?.operation_type || 'NA',
        },
        {
            key: 'is_active',
            label: 'Status',
            render: (row) => (row.is_active === 'Active' ? 'Active' : 'Inactive'),
        },
    ];
    const filterableColumns = ['operation_name', 'operation_type', 'is_active'];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() =>
                        navigate('/operation-masters/create-operation')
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
                        data={operationData}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default OperationMasterList;
