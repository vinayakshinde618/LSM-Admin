import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';
import useFetchById from '../../../../utils/useFetchById';

const ViewQualityChecklist = () => {
    const { id } = useParams();
    const [qualityChecklistData, setQualityChecklistData] = useState({});

    // useEffect(() => {
    //     const storedData =
    //         JSON.parse(localStorage.getItem('qualityChecklistFormData')) || [];
    //     const foundCustomer = storedData?.find(
    //         (customer) => customer.id === parseInt(id)
    //     );
    //     if (foundCustomer) {
    //         setQualityChecklistData(foundCustomer);
    //     }
    // }, [id]);
    const payload = {
        modelName: "qa_checklist_masters",
        schema: "public",
        whereCondition: { id: parseInt(id) },
        relations: [
            {
                module: "qa_checklist_type_masters",
                moduleAs: "checklistType"
            },
        ]
    };
    
    const { data: operationData, loading, error } = useFetchById("/getRecords", payload);
    useEffect(() => {
        if (operationData && Array.isArray(operationData) && operationData.length > 0) {
            const operation = operationData[0]; // Extract the first object from the array
            setQualityChecklistData({
                qachecklistType: operation?.checklistType?.qa_checklist_type_name || "",
                qa_checklist_name:operation?.qa_checklist_name || "",
                description:operation?.description || "",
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
                                                Checklist Name
                                            </td>
                                            <td>
                                                {qualityChecklistData.qa_checklist_name ||
                                                    'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Checklist Type
                                            </td>
                                            <td>
                                                {qualityChecklistData.qachecklistType ||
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
                                                Description
                                            </td>
                                            <td>
                                                {qualityChecklistData?.description ||
                                                    'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Status
                                            </td>
                                            <td>
                                                {qualityChecklistData?.is_active || 'NA'}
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

export default ViewQualityChecklist;
