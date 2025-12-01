import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';
import useFetchList from '../../../../utils/useFetchList';

const QualityChecklistTypeList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
   
    const payload = {
        modelName: "qa_checklist_type_masters",
        schema: "public",
        search: {
            searchKeyword: "",
            field_name: [
                "qa_checklist_type_name",
                "is_active",
            ]
        },
        pagination: {
            page: 1,
            pageSize: 10
        },
    };
    
    const { data: qaCheckTypeData, loading, error } = useFetchList("/getRecords", payload);
    const columns = [
        {
            key: 'qa_checklist_type_name',
            label: 'Checklist Type',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>
                        {row.qa_checklist_type_name}
                    </span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/quality-checlist-types/view-quality-checlist-type/${row.id}`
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
                                    `/quality-checlist-types/update-quality-checlist-type/${row.id}`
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
    const filterableColumns = ['qa_checklist_type_name', 'is_active'];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() =>
                        navigate(
                            '/quality-checlist-types/create-quality-checlist-type'
                        )
                    }
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Quality Checklist Type
                </button>
            </CustomBreadcrumb>
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={true}
                        data={qaCheckTypeData}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default QualityChecklistTypeList;
