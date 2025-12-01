import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';

const ViewBusinessUnit = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [businessData, setBusinessData] = useState([]);

    useEffect(() => {
        // Retrieve stored data from localStorage
        const storedData =
            JSON.parse(localStorage.getItem('businessFormData')) || [];
        const selectedRole = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (selectedRole) {
            setBusinessData(selectedRole);
        }
    }, [id]);

    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card p-4'>
                    <table className='table table-bordered'>
                        <tbody>
                            <tr>
                                <th className='fw-bold text-muted w-25'>
                                    Business Unit
                                </th>
                                <td className='text-muted'>
                                    {businessData?.businessUnit}
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>
                                    Is Active
                                </th>
                                <td className='text-muted'>
                                    {businessData?.isActive ? 'Yes' : 'No'}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ViewBusinessUnit;
