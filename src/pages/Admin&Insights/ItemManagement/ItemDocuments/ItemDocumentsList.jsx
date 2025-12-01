import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';
import useFetchList from '../../../../utils/useFetchList';

const ItemDocumentsList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    
    const payload = {
        modelName: "item_documents",
        schema: "public",
        search: {
            searchKeyword: "",
            field_name: [
                "item.item_name",
                "title",
                "is_active",
            ]
        },
        pagination: {
            page: 1,
            pageSize: 10
        },
        relations: [
            {
                module: "item_masters",
                moduleAs: "item"
            },
        ]
    };
    
    const { data: itemDocumentsData, loading, error } = useFetchList("/getRecords", payload);
    const columns = [
        {
            key: 'item.item_name',
            label: 'Item',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>{row?.item?.item_name}</span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/item-design-documents/view-item-design-document/${row.id}`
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
                                    `/item-design-documents/update-item-design-document/${row.id}`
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
            key: 'title',
            label: 'Title',
        },
        {
            key: 'is_active',
            label: 'Status',
            render: (row) => (row.is_active === 'Active' ? 'Active' : 'Inactive'),
        },
    ];
    const filterableColumns = ['item.item_name','title', 'is_active'];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() =>
                        navigate('/item-design-documents/create-item-design-document')
                    }
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Item Design Document
                </button>
            </CustomBreadcrumb>
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={true}
                        data={itemDocumentsData}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default ItemDocumentsList;
