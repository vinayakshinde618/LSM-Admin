import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';

const ViewProjectType = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [projectTypeData, setProjectTypeData] = useState([]);

    useEffect(() => {
        // Retrieve stored data from localStorage
        const storedData =
            JSON.parse(localStorage.getItem('projectTypeFormData')) || [];
        const selectedRole = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (selectedRole) {
            setProjectTypeData(selectedRole);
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
                                    Project Type
                                </th>
                                <td className='text-muted'>
                                    {projectTypeData?.projectType}
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>
                                    Is Active
                                </th>
                                <td className='text-muted'>
                                    {projectTypeData?.isActive ? 'Yes' : 'No'}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ViewProjectType;
