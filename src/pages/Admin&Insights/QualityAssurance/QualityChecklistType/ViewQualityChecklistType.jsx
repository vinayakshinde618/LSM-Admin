import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import useFetchById from '../../../../utils/useFetchById';

const ViewQualityChecklistType = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [qachecklistTypeData, setQAchecklistTypeData] = useState([]);

      const payload = {
            modelName: "qa_checklist_type_masters",
            schema: "public",
            whereCondition: { id: parseInt(id) }
        };
        
        const { data: qaChecklistTypeData, loading, error } = useFetchById("/getRecords", payload);
    
        useEffect(() => {
            if (qaChecklistTypeData && Array.isArray(qaChecklistTypeData) && qaChecklistTypeData.length > 0) {
                const qaType = qaChecklistTypeData[0]; // Extract the first object from the array
                setQAchecklistTypeData({
                    qa_checklist_type_name: qaType.qa_checklist_type_name || "",
                    is_active: qaType.is_active, // Convert to boolean
                });
            }
        }, [qaChecklistTypeData]);

    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card p-4'>
                    <table className='table table-bordered'>
                        <tbody>
                            <tr>
                                <th className='fw-bold text-muted w-25'>
                                    Checklist Type
                                </th>
                                <td className='text-muted'>
                                    {qachecklistTypeData?.qa_checklist_type_name || "NA"}
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>Status</th>
                                <td className='text-muted'>
                                    {qachecklistTypeData?.is_active || "NA"}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ViewQualityChecklistType;
