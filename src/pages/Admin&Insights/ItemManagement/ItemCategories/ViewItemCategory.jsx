import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import useFetchById from '../../../../utils/useFetchById';

const ViewItemCategory = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [itemCategoryData, setItemCategoryData] = useState([]);
    const payload = {
            modelName: "item_category_masters",
            schema: "public",
            whereCondition: { id: parseInt(id) }
        };
        
        const { data: itemCategiesData, loading, error } = useFetchById("/getRecords", payload);
    
        useEffect(() => {
            if (itemCategiesData && Array.isArray(itemCategiesData) && itemCategiesData.length > 0) {
                const operation = itemCategiesData[0]; // Extract the first object from the array
                setItemCategoryData({
                    item_category_name: operation.item_category_name || "",
                    is_active: operation.is_active, // Convert to boolean
                });
            }
        }, [itemCategiesData]);

    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card p-4'>
                    <table className='table table-bordered'>
                        <tbody>
                            <tr>
                                <th className='fw-bold text-muted w-25'>
                                    Item Category
                                </th>
                                <td className='text-muted'>
                                    {itemCategoryData?.item_category_name || "NA"}
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>Status</th>
                                <td className='text-muted'>
                                    {itemCategoryData?.is_active || "NA"}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default ViewItemCategory;
