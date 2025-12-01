import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';

const ViewChecklist = () => {
    const { id } = useParams();
    const [checklistData, setChecklistData] = useState({});

    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('checklistsFormData')) || [];
        const foundCustomer = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (foundCustomer) {
            setChecklistData(foundCustomer);
        }
    }, [id]);
    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <div className='row'>
                        {/* Left Column */}
                        <div className='col-md-6'>
                            <div className='table-responsive'>
                                <table className='table table-bordered'>
                                    <tbody>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Checklist
                                            </td>
                                            <td>
                                                {checklistData.checklist ||
                                                    '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Description
                                            </td>
                                            <td>
                                                {checklistData.description ||
                                                    '--'}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className='col-md-6'>
                            <div className='table-responsive'>
                                <table className='table table-bordered'>
                                    <tbody>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Frequency
                                            </td>
                                            <td>
                                                {checklistData.frequency ||
                                                    '--'}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ViewChecklist;
