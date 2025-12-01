import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';
import useFetchList from '../../../../utils/useFetchList';

const MachineOperationMappingList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    // useEffect(() => {
    //     const storedData =
    //         JSON.parse(localStorage.getItem('machineMappingFormData')) || [];
    //     setData(storedData);
    // }, []);
    const payload = {
            modelName: "machine_operation_mappings",
            schema: "public",
            search: {
                searchKeyword: "",
                field_name: [
                    "machine.machine_name",
                    "operation.operation_name",
                    "hourly_rate",
                    "is_active",
                ]
            },
            pagination: {
                page: 1,
                pageSize: 10
            },
            relations: [
                {
                    module: "machine_masters",
                    moduleAs: "machine"
                },
                {
                    module: "operation_masters",
                    moduleAs: "operation"
                },
            ]
        };
        
        const { data: machineOperationData, loading, error } = useFetchList("/getRecords", payload);
    const columns = [
        {
            key: 'machineName',
            label: 'Machine',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>
                        {row?.machine?.machine_name}
                    </span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/machine-operation-mappings/view-machine-operation-mapping/${row.id}`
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
                                    `/machine-operation-mappings/update-machine-operation-mapping/${row.id}`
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
            key: 'operationName',
            label: 'Operation',
            render: (row) => row?.operation?.operation_name || 'NA',
        },
        {
            key: 'status',
            label: 'status',
            render: (row) => (row.is_active === 'Active' ? 'Active' : 'Inactive'),
        },
    ];
    const filterableColumns = [
        'machineName',
        'operationName',
        'status',
    ];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() => navigate('/machine-operation-mappings/create-machine-operation-mapping')}
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Machine Operation Mapping
                </button>
            </CustomBreadcrumb>
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={true}
                        data={machineOperationData}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default MachineOperationMappingList;
