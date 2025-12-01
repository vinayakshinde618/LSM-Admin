import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';
import useFetchById from '../../../../utils/useFetchById';

const ViewItemDocument = () => {
    const { id } = useParams();
    const [itemDocumentData, setItemDocumentData] = useState({});

    // useEffect(() => {
    //     const storedData =
    //         JSON.parse(localStorage.getItem('itemDocumentFormData')) || [];
    //     const foundCustomer = storedData?.find(
    //         (customer) => customer.id === parseInt(id)
    //     );
    //     if (foundCustomer) {
    //         setItemDocumentData(foundCustomer);
    //     }
    // }, [id]);
    const payload = {
        modelName: "item_documents",
        schema: "public",
        whereCondition: { id: parseInt(id) },
        relations: [
            {
                module: "item_masters",
                moduleAs: "item"
            },
        ]
    };
    
    const { data: itemDocumentsData, loading, error } = useFetchById("/getRecords", payload);
    useEffect(() => {
        if (itemDocumentsData && Array.isArray(itemDocumentsData) && itemDocumentsData.length > 0) {
            const item = itemDocumentsData[0]; // Extract the first object from the array
            setItemDocumentData({
                item_name: item?.item?.item_name|| "",
                url: item?.url || "",
                title: item?.title || "",
                is_active: item?.is_active, // Convert to boolean
            });
        }
    }, [itemDocumentsData]);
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
                                                Item Name
                                            </td>
                                            <td>
                                                {itemDocumentData?.item_name ||
                                                    'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Title
                                            </td>
                                            <td>
                                                {itemDocumentData.title ||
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
                                             Upload File
                                            </td>
                                            <td>
                                                {/* {itemDocumentData.uploadFile ||
                                                    '--'} */}
                                                    
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Status
                                            </td>
                                            <td>
                                                {itemDocumentData.is_active || 'NA'}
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

export default ViewItemDocument;
