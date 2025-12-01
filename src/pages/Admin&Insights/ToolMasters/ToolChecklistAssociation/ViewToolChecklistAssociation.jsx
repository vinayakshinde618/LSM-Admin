import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';

const ViewToolChecklist = () => {
    const { id } = useParams();
    const [toolchecklistData, setToolChecklistData] = useState({});

    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('toolchecklistsFormData')) || [];
        const foundCustomer = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (foundCustomer) {
            setToolChecklistData(foundCustomer);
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
                                    Tool
                                </th>
                                <td className='text-muted'>
                                    {toolchecklistData?.tool}
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>
                                    Frequency
                                </th>
                                <td className='text-muted'>
                                    {toolchecklistData?.frequency}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ViewToolChecklist;
