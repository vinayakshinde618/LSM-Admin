import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';

const TeamList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('teamFormData')) || [];
        setData(storedData);
    }, []);
    
    const columns = [
        {
            key: 'team',
            label: 'Teams',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold text-muted'>
                        {row.team}
                    </span>
                    <br />
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(
                                    `/teams/view-team/${row.id}`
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
                                navigate(`/teams/update-team/${row.id}`); // Navigate with ID
                            }}
                        >
                            Edit
                        </a>
                    </div>
                </div>
            ),
        },
        {
            key: 'plantName',
            label: 'Plant Name',
        },
        {
            key: 'businessUnit',
            label: 'Business Unit',
        },
        {
            key: 'head',
            label: 'Head',
        },
        {
            key: 'email',
            label: 'E-Mail',
        },
        {
            key: 'isActive',
            label: 'Is Active',
            render: (row) => (row.isActive ? 'Yes' : 'No'),
        },
    ];
    const filterableColumns = [
        'team',
        'plantName',
        'businessUnit',
        'head',
        'email',
        'isActive',
    ];
    return (
        <>
            <CustomBreadcrumb>
                <button
                    class='btn btn-primary'
                    onClick={() => navigate('/teams/create-team')}
                    style={{ fontSize: '13px' }}
                >
                    {' '}
                    + Add New Team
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

export default TeamList;
