import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';
import useFetchById from '../../../../utils/useFetchById';

const ViewItem = () => {
    const { id } = useParams();
    const [itemData, setItemData] = useState({});

    // useEffect(() => {
    //     const storedData =
    //         JSON.parse(localStorage.getItem('itemsFormData')) || [];
    //     const foundCustomer = storedData?.find(
    //         (customer) => customer.id === parseInt(id)
    //     );
    //     if (foundCustomer) {
    //         setItemData(foundCustomer);
    //     }
    // }, [id]);
    const payload = {
        modelName: "item_masters",
        schema: "public",
        whereCondition: { id: parseInt(id) },
        relations: [
            {
                module: "item_category_masters",
                moduleAs: "itemCategory"
            },
        ]
    };

    const { data: itemsData, loading, error } = useFetchById("/getRecords", payload);

    useEffect(() => {
        if (itemsData && Array.isArray(itemsData) && itemsData.length > 0) {
            const item = itemsData[0]; // Extract the first object from the array
            setItemData({
                itemCategory: item.itemCategory.item_category_name || "",
                drawing_no: item.drawing_no || "",
                material: item.material || "",
                size: item.size || "",
                item_name: item.item_name || "",
                description: item.description || "",
                is_active: item.is_active, // Convert to boolean
            });
        }
    }, [itemsData]);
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
                                                Item Category
                                            </td>
                                            <td>{itemData.itemCategory || 'NA'}</td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Drawing Number
                                            </td>
                                            <td>
                                                {itemData.drawing_no || 'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Mat
                                            </td>
                                            <td>{itemData.material || 'NA'}</td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Size
                                            </td>
                                            <td>{itemData.size || 'NA'}</td>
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
                                                Item Name
                                            </td>
                                            <td>{itemData.item_name || 'NA'}</td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Description
                                            </td>
                                            <td>
                                                {itemData.description || 'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                               Status
                                            </td>
                                            <td>
                                                {itemData.is_active || 'NA'}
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

export default ViewItem;
