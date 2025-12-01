import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';

const ViewDesignation = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [designationData, setDesignationData] = useState([]);

    useEffect(() => {
        // Retrieve stored data from localStorage
          const storedData =
              JSON.parse(localStorage.getItem('designationFormData')) || [];
          const selectedDesignation = storedData?.find(
              (customer) => customer.id === parseInt(id)
          );
        // const storedData =
        //     JSON.parse(localStorage.getItem('designationFormData')) || [];
        // const selectedDesignation = storedData.find((item) => item.id === id);
        if (selectedDesignation) {
            setDesignationData(selectedDesignation);
        }
    }, [id]);
console.log('designationFormData', designationData);

    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card p-4'>
                    <table className='table table-bordered'>
                        <tbody>
                            <tr>
                                <th className='fw-bold text-muted w-25'>
                                    Designation
                                </th>
                                <td className='text-muted'>
                                    {designationData?.designation}
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>
                                    Is Active
                                </th>
                                <td className='text-muted'>
                                    {designationData?.isActive ? 'Yes' : 'No'}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ViewDesignation;
