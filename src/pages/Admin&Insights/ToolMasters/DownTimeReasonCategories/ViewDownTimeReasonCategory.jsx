import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';

const ViewDownTimeReasonCategory = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [downtimereasonCategoryData, setDownTimeReasonCategoryData] = useState([]);

    useEffect(() => {
        // Retrieve stored data from localStorage
        const storedData =
            JSON.parse(localStorage.getItem('downtimereasonCategoryData')) ||
            [];
        const selectedRole = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (selectedRole) {
            setDownTimeReasonCategoryData(selectedRole);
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
                                    Down Time Reason Category
                                </th>
                                <td className='text-muted'>
                                    {
                                        downtimereasonCategoryData?.downtimereasonCategory
                                    }
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>
                                    Is Active
                                </th>
                                <td className='text-muted'>
                                    {downtimereasonCategoryData?.isActive
                                        ? 'Yes'
                                        : 'No'}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ViewDownTimeReasonCategory;
