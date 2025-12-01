import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';
import useFetchList from '../../../../utils/useFetchList';

const QualityChecklistList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    // useEffect(() => {
    //     const storedData =
    //         JSON.parse(localStorage.getItem('qualityChecklistFormData')) || [];
    //     setData(storedData);
    // }, []);
    const payload = {
        modelName: "qa_checklist_masters",
        schema: "public",
        search: {
            searchKeyword: "",
            field_name: [
                "qa_checklist_name",
                "checklistType.qa_checklist_type_name",
                "is_active",
            ]
        },
        pagination: {
            page: 1,
            pageSize: 10
        },
        relations: [
            {
                module: "qa_checklist_type_masters",
                moduleAs: "checklistType"
            },
        ]
    };
    
    const { data: qachecklistData, loading, error } = useFetchList("/getRecords", payload);
    const columns = [
        {
            key: 'qa_checklist_name',
            label: 'Checklist Name',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>
                        {row.qa_checklist_name}
                    </span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/quality-checlists/view-quality-checlist/${row.id}`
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
                                    `/quality-checlists/update-quality-checlist/${row.id}`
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
            key: 'checklistType.qa_checklist_type_name',
            label: 'Checklist Type',
            render: (row) => row?.checklistType?.qa_checklist_type_name || 'NA',
        },
        {
            key: 'is_active',
            label: 'Status',
            render: (row) => (row.is_active === 'Active' ? 'Active' : 'Inactive'),
        },
    ];
    const filterableColumns = ['qa_checklist_name', 'checklistType.qa_checklist_type_name', 'is_active'];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() =>
                        navigate('/quality-checlists/create-quality-checlist')
                    }
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Quality Checklist
                </button>
            </CustomBreadcrumb>
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={true}
                        data={qachecklistData}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default QualityChecklistList;
