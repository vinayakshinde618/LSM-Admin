import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';
import useFetchById from '../../../../utils/useFetchById';

const ViewOperationMaster = () => {
    const { id } = useParams();
    const [operationsData, setOperationsData] = useState({});
    const payload = {
        modelName: "operation_masters",
        schema: "public",
        whereCondition: { id: parseInt(id) },
        relations: [
            {
                module: "operation_type_masters",
                moduleAs: "operationType"
            },
        ]
    };
    
    const { data: operationData, loading, error } = useFetchById("/getRecords", payload);
    useEffect(() => {
        if (operationData && Array.isArray(operationData) && operationData.length > 0) {
            const operation = operationData[0]; // Extract the first object from the array
            setOperationsData({
                operation_type: operation?.operationType?.operation_type || "",
                operation_name:operation?.operation_name || "",
                is_active: operation?.is_active, // Convert to boolean
            });
        }
    }, [operationData]);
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
                                                Operation Type
                                            </td>
                                            <td>
                                                {operationsData.operation_type ||
                                                    '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Status
                                            </td>
                                            <td>
                                                {operationsData?.is_active || 'NA'}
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
                                                Operation Name
                                            </td>
                                            <td>
                                                {operationsData.operation_name ||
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

export default ViewOperationMaster;
