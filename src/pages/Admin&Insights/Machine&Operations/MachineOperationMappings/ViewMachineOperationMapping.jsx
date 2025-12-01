import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';
import useFetchById from '../../../../utils/useFetchById';

const ViewMachineOperationMapping = () => {
    const { id } = useParams();
    const [mappigData, setMappingData] = useState({});

    // useEffect(() => {
    //     const storedData =
    //         JSON.parse(localStorage.getItem('machineMappingFormData')) || [];
    //     const foundCustomer = storedData?.find(
    //         (customer) => customer.id === parseInt(id)
    //     );
    //     if (foundCustomer) {
    //         setMappingData(foundCustomer);
    //     }
    // }, [id]);
    const viewpagePayload = {
            modelName: "machine_operation_mappings",
            schema: "public",
            whereCondition: { id: parseInt(id) },
            relations: [
                {
                    module: "machine_masters",
                    moduleAs: "machine"
                },
                {
                    module: "operation_masters",
                    moduleAs: "operation"
                },
            ]
        };
    
        const { data: machineoperationsData, loading, error } = useFetchById("/getRecords", viewpagePayload);
        useEffect(() => {
            if (machineoperationsData && Array.isArray(machineoperationsData) && machineoperationsData.length > 0) {
                const operation = machineoperationsData[0]; // Extract the first object from the array
                setMappingData({
                    operationName: operation.operation.operation_name || "",
                    machineName: operation.machine.machine_name || "",
                    hourly_rate: operation.hourly_rate || "",
                    is_active: operation.is_active,
                });
            }
        }, [machineoperationsData]);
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
                                                Machine 
                                            </td>
                                            <td>
                                                {mappigData.machineName || 'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Operation 
                                            </td>
                                            <td>
                                                {mappigData.operationName ||
                                                    'NA'}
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
                                                Machine Hourly Rate
                                            </td>
                                            <td>
                                                {mappigData.hourly_rate ||
                                                    'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                               Status
                                            </td>
                                            <td>
                                                {mappigData?.is_active|| 'NA'}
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

export default ViewMachineOperationMapping;
