import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';

const ViewToolSpecification = () => {
    const { id } = useParams();
    const [toolSpecificationData, setToolSpecificationData] = useState({});

    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('toolSpecificationData')) || [];
        const foundCustomer = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (foundCustomer) {
            setToolSpecificationData(foundCustomer);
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
                                                Plant
                                            </td>
                                            <td>
                                                {toolSpecificationData.plant ||
                                                    '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Is Active
                                            </td>
                                            <td>
                                                {toolSpecificationData?.isActive ? 'Yes' : 'No' ||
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
                                                Tool Specifications Description
                                            </td>
                                            <td>
                                                {toolSpecificationData.toolSpecificationDesc ||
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

export default ViewToolSpecification;
