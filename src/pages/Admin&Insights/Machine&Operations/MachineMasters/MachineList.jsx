import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';
import useFetchList from '../../../../utils/useFetchList';
import formatDate from '../../../../utils/DayFirstFormat';

const MachineList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const payload = {
        modelName: "machine_masters",
        schema: "public",
        search: {
            searchKeyword: "",
            field_name: ["machine_name","serial_number","manufacturing_date", "is_active"]
        },
        pagination: {
            page: 1,
            pageSize: 10
        }
    }
    const { data: machinesData, loading, error } = useFetchList("/listRole",payload);
    
    const columns = [
        {
            key: 'machine_name',
            label: 'Machine Name',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>
                        {row.machine_name}
                    </span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/machine-masters/view-machine/${row.id}`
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
                                    `/machine-masters/update-machine/${row.id}`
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
            key: 'serial_number',
            label: 'Machine Serial Number',
        },
        {
            key: 'manufacturing_date',
            label: 'Date Of Manufacturing',
            render: (row) => formatDate(row.manufacturing_date),
        },
        {
            key: 'is_active',
            label: 'status',
            render: (row) => (row.is_active === 'Active' ? 'Active' : 'Inactive'),
        },
    ];
    const filterableColumns = ['machine_name','serial_number','manufacturing_date','is_active'];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() => navigate('/machine-masters/create-machine')}
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Machine
                </button>
            </CustomBreadcrumb>
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={true}
                        data={machinesData}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default MachineList;
