import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';

const ViewTool = () => {
    const { id } = useParams();
    const [toolsData, setToolsData] = useState({});
    const [itemDetails, setItemDetails] = useState([]);

    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('toolsFormData')) || [];
        const foundCustomer = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (foundCustomer) {
            setToolsData(foundCustomer);
        }
         if (foundCustomer) {
             setItemDetails(foundCustomer.itemDetails || []);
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
                                                {toolsData.plantName || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Tool Category
                                            </td>
                                            <td>
                                                {toolsData.toolCategory || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Tool Sub Category
                                            </td>
                                            <td>
                                                {toolsData.toolSubCategory ||
                                                    '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Tool Name
                                            </td>
                                            <td>
                                                {toolsData.toolName || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Tool Make
                                            </td>
                                            <td>
                                                {toolsData.toolMake || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Tool Model
                                            </td>
                                            <td>
                                                {toolsData.toolModel || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Tool Serial Number
                                            </td>
                                            <td>
                                                {toolsData.toolSerialNumber ||
                                                    '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Date Of Manufacturing
                                            </td>
                                            <td>
                                                {toolsData.dateOfManufacturing ||
                                                    '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Date Of Installation
                                            </td>
                                            <td>
                                                {toolsData.dateOfInstallation ||
                                                    '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Abbreviation
                                            </td>
                                            <td>
                                                {toolsData.abbreviation || '--'}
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
                                                Location
                                            </td>
                                            <td>
                                                {toolsData.location || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Capacity
                                            </td>
                                            <td>
                                                {toolsData.capacity || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Warranty AMC From Date
                                            </td>
                                            <td>
                                                {toolsData.warrantyAMCFromDate ||
                                                    '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Warranty AMC To Date
                                            </td>
                                            <td>
                                                {toolsData.warrantyAMCToDate ||
                                                    '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Purchase Cost
                                            </td>
                                            <td>
                                                {toolsData.purchaseCost || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Tool Setup Time (In Mins.)
                                            </td>
                                            <td>
                                                {toolsData.toolSetupTime ||
                                                    '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                AMC Cost
                                            </td>
                                            <td>{toolsData.AMCCost || '--'}</td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                AMC Vendor
                                            </td>
                                            <td>
                                                {toolsData.AMCVendor || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Is AMC Applicable
                                            </td>
                                            <td>
                                                {toolsData.isAMCApplicable
                                                    ? 'Yes'
                                                    : 'No' || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Is Active
                                            </td>
                                            <td>
                                                {toolsData.isActive
                                                    ? 'Yes'
                                                    : 'No' || '--'}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='card py-3 px-3 mt-2'>
                    <h5 className='text-muted'>Tool Specifications Details</h5>
                    <div
                        className='table-container'
                        style={{ overflowX: 'auto', width: '100%' }}
                    >
                        <table class='table table-striped table-bordered table-hover custom-table'>
                            <thead>
                                <tr>
                                    <th>Tool Specifications</th>
                                    <th>Description</th>
                                </tr>
                            </thead>
                            <tbody>
                                {itemDetails?.length > 0 ? (
                                    itemDetails.map((contact, index) => (
                                        <tr key={index}>
                                            <td>
                                                {contact.toolSpecifications}
                                            </td>
                                            <td>{contact.description}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan='8'
                                            className='text-center text-muted'
                                        >
                                            No data found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ViewTool;
