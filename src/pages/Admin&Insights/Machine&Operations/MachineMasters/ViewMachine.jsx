import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';
import useFetchById from '../../../../utils/useFetchById';
import formatDate from '../../../../utils/DayFirstFormat';

const ViewTool = () => {
    const { id } = useParams();
    const [machineData, setMachineData] = useState({});
    const payload = {
        modelName: "machine_masters",
        schema: "public",
        whereCondition: {
            id: parseInt(id)
        },
        relations: [
            {
                module: "organization_masters",
                moduleAs: "organization"
            },
            {
                module: "user_masters",
                moduleAs: "createdBy"
            },
            {
                module: "user_masters",
                moduleAs: "updatedBy"
            }
        ]
    };
        
        const { data: machinesData, loading, error } = useFetchById("/getRecords", payload);
        useEffect(() => {
            if (machinesData && Array.isArray(machinesData) && machinesData.length > 0) {
                const machine = machinesData[0]; // Extract the first object from the array
                setMachineData({
                    machine_name: machine.machine_name,
                machine_make: machine.machine_make,
                machine_model: machine.machine_model,
                serial_number: machine.serial_number,
                manufacturing_date: formatDate(machine.manufacturing_date),
                installation_date: formatDate(machine.installation_date),
                warranty_amc_from_date: formatDate(machine.warranty_amc_from_date),
                warranty_amc_to_date: formatDate(machine.warranty_amc_to_date),
                purchase_cost: machine.purchase_cost,
                amc_cost: machine.amc_cost,
                amc_vendor: machine.amc_vendor,
                is_active: machine.is_active, // Convert to boolean
                });
            }
        }, [machinesData]);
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
                                                Machine Name
                                            </td>
                                            <td className='text-muted'>
                                                {machineData.machine_name || 'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Machine Make
                                            </td>
                                            <td className='text-muted'>
                                                {machineData.machine_make || 'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Machine Model
                                            </td>
                                            <td className='text-muted'>
                                                {machineData.machine_model || 'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Machine Serial Number
                                            </td>
                                            <td className='text-muted'>
                                                {machineData.serial_number ||
                                                    'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Date Of Manufacturing
                                            </td>
                                            <td className='text-muted'>
                                                {machineData.manufacturing_date ||
                                                    'Not Set'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Date Of Installation
                                            </td>
                                            <td className='text-muted'>
                                                {machineData.installation_date ||
                                                    'Not Set'}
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
                                                Warranty AMC From Date
                                            </td>
                                            <td className='text-muted'>
                                                {machineData.warranty_amc_from_date ||
                                                    'Not Set'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Warranty AMC To Date
                                            </td>
                                            <td className='text-muted'>
                                                {machineData.warranty_amc_to_date ||
                                                    'Not Set'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Purchase Cost
                                            </td>
                                            <td className='text-muted'>
                                                {machineData.purchase_cost || 'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                AMC Cost
                                            </td>
                                            <td className='text-muted'>{machineData.amc_cost || 'NA'}</td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                AMC Vendor
                                            </td>
                                            <td className='text-muted'>
                                                {machineData.amc_vendor || 'NA'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Status
                                            </td>
                                            <td className='text-muted'> 
                                                {machineData.is_active || 'NA'}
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

export default ViewTool;
