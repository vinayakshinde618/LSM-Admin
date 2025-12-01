import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import useFetchById from '../../../../utils/useFetchById';

const ViewBranch = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [branchData, setBranchData] = useState([]);
    const payload = {
        modelName: "branch_masters",
        schema: "public",
        whereCondition: { id: parseInt(id) }
    };
    
    const { data: branchsData, loading, error } = useFetchById("/getRecords", payload);

    useEffect(() => {
        if (branchsData && Array.isArray(branchsData) && branchsData.length > 0) {
            const branch = branchsData[0]; // Extract the first object from the array
            setBranchData({
                branch_name: branch.branch_name || "NA",
                is_active: branch.is_active ? "Active": "Inactive" || "NA", 
            });
        }
    }, [branchsData]);

    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card p-4'>
                    <table className='table table-bordered'>
                        <tbody>
                            <tr>
                                <th className='fw-bold text-muted w-25'>
                                    Branch
                                </th>
                                <td className='text-muted'>
                                    {branchData?.branch_name}
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>Status</th>
                                <td className='text-muted'>
                                    {branchData?.is_active}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ViewBranch;
