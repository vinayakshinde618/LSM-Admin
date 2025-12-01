import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';

const ViewToolCategory = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [toolCategoryData, setToolCategoryData] = useState([]);

    useEffect(() => {
        // Retrieve stored data from localStorage
        const storedData =
            JSON.parse(localStorage.getItem('toolCategoryData')) || [];
        const selectedRole = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (selectedRole) {
            setToolCategoryData(selectedRole);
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
                                    Tool Category
                                </th>
                                <td className='text-muted'>
                                    {toolCategoryData?.toolCategory}
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>
                                    Is Active
                                </th>
                                <td className='text-muted'>
                                    {toolCategoryData?.isActive ? 'Yes' : 'No'}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ViewToolCategory;
