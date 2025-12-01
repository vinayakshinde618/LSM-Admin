import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';
import useFetchList from '../../../../utils/useFetchList';

const ItemsList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    // useEffect(() => {
    //     const storedData =
    //         JSON.parse(localStorage.getItem('itemsFormData')) || [];
    //     setData(storedData);
    // }, []);
    const payload = {
            modelName: "item_masters",
            schema: "public",
            search: {
                searchKeyword: "",
                field_name: [
                    "item_name",
                    "itemCategory.item_category_name",
                    "drawing_no",
                    "is_active",
                ]
            },
            pagination: {
                page: 1,
                pageSize: 10
            },
            relations: [
                {
                    module: "item_category_masters",
                    moduleAs: "itemCategory"
                },
            ]
        };
        
        const { data: itemsData, loading, error } = useFetchList("/getRecords", payload);
    const columns = [
        {
            key: 'itemCategory',
            label: 'Item Category',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>
                        {row.itemCategory.item_category_name}
                    </span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(`/item-masters/view-item/${row.id}`); // Navigate with ID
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
                                navigate(`/item-masters/update-item/${row.id}`); // Navigate with ID
                            }}
                        >
                            Edit
                        </a>
                    </div>
                </div>
            ),
        },
        {
            key: 'drawing_no',
            label: 'Drawing No',
        },
        {
            key: 'item_name',
            label: 'Item Name',
        },
        {
            key: 'is_active',
            label: 'Status',
            render: (row) => (row.is_active === 'Active' ? 'Active' : 'Inactive'),
        },
    ];
    const filterableColumns = ['itemCategory','item_name','drawing_no', 'is_active'];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() => navigate('/item-masters/create-item')}
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Item
                </button>
            </CustomBreadcrumb>
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={true}
                        data={itemsData}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default ItemsList;
