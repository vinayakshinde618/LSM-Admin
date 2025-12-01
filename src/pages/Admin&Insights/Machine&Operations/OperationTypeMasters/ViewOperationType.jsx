import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import useFetchById from '../../../../utils/useFetchById';

const ViewOperationType = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [operationTypeData, setOperationtypeData] = useState([]);

    const payload = {
        modelName: "operation_type_masters",
        schema: "public",
        whereCondition: { id: parseInt(id) }
    };
    
    const { data: operationtypeData, loading, error } = useFetchById("/getRecords", payload);

    useEffect(() => {
        if (operationtypeData && Array.isArray(operationtypeData) && operationtypeData.length > 0) {
            const operation = operationtypeData[0]; // Extract the first object from the array
            setOperationtypeData({
                operation_type: operation.operation_type || "",
                is_active: operation.is_active, // Convert to boolean
            });
        }
    }, [operationtypeData]);

    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card p-4'>
                    <table className='table table-bordered'>
                        <tbody>
                            <tr>
                                <th className='fw-bold text-muted w-25'>
                                    Operation Type
                                </th>
                                <td className='text-muted'>
                                    {operationTypeData?.operation_type || "NA"}
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>Status</th>
                                <td className='text-muted'>
                                    {operationTypeData?.is_active || "NA"}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ViewOperationType;
