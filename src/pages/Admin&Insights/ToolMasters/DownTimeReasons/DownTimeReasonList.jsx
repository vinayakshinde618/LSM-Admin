import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';

const DownTimeReasonList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('downtimereasonData')) || [];
        setData(storedData);
    }, []);
    const columns = [
        {
            key: 'downtimereasonCategory',
            label: 'Down Time Reason Category',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>
                        {row.downtimereasonCategory}
                    </span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/down-time-reasons/view-down-time-reason/${row.id}`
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
                                    `/down-time-reasons/update-down-time-reason/${row.id}`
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
            key: 'downtimereasonDisc',
            label: 'Down Time Reason Description',
        },
        {
            key: 'isActive',
            label: 'Is Active',
            render: (row) => (row.isActive ? 'Yes' : 'No'),
        },
    ];
    const filterableColumns = [
        'downtimereasonCategory',
        'downtimereasonDisc',
        'isActive',
    ];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() =>
                        navigate('/down-time-reasons/create-down-time-reason')
                    }
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Down Time Reason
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

export default DownTimeReasonList;
