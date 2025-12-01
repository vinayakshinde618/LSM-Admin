import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';
import useFetchList from '../../../../utils/useFetchList';

const OperationTypeList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const payload = {
        modelName: "operation_type_masters",
        schema: "public",
        search: {
            searchKeyword: "",
            field_name: ["operation_type", "is_active"]
        },
        pagination: {
            page: 1,
            pageSize: 10
        }
    }
    const { data: operationTypeData, loading, error } = useFetchList("/getRecords",payload);
    const columns = [
        {
            key: 'operation_type',
            label: 'Operation Type',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>
                        {row.operation_type}
                    </span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/operation-type-masters/view-operation-type/${row.id}`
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
                                    `/operation-type-masters/update-operation-type/${row.id}`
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
            key: 'is_active',
            label: 'status',
            render: (row) => (row.is_active === 'Active' ? 'Active' : 'Inactive'),
        },
    ];
    const filterableColumns = ['operationType', 'status'];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() =>
                        navigate(
                            '/operation-type-masters/create-operation-type'
                        )
                    }
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Operation Type
                </button>
            </CustomBreadcrumb>
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={true}
                        data={operationTypeData}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default OperationTypeList;
