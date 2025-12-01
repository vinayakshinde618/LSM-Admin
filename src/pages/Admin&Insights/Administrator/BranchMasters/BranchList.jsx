import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';
import useFetchList from '../../../../utils/useFetchList';

const BranchList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    // useEffect(() => {
    //     const storedData =
    //         JSON.parse(localStorage.getItem('branchFormData')) || [];
    //     setData(storedData);
    // }, []);
    const payload = {
        modelName: "branch_masters",
        schema: "public",
        search: {
            searchKeyword: "",
            field_name: ["branch_name", "is_active"]
        },
        pagination: {
            page: 1,
            pageSize: 10
        }
    }
    const { data: branchData, loading, error } = useFetchList("/getRecords", payload);
    const columns = [
        {
            key: 'branch_name',
            label: 'Branch',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>{row.branch_name}</span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/branch-masters/view-branch/${row.id}`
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
                                    `/branch-masters/update-branch/${row.id}`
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
            label: 'Status',
            render: (row) => (row.is_active ? 'Active' : 'Inactive'),
        },
    ];
    const filterableColumns = ['branch_name', 'is_active'];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() => navigate('/branch-masters/create-branch')}
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Branch
                </button>
            </CustomBreadcrumb>
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={true}
                        data={branchData}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default BranchList;
