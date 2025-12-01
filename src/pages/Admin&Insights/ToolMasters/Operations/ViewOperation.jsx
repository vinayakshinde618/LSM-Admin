import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';

const ViewOperation = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [operationData, setOperationData] = useState([]);
    const [toolDetails, setToolDetails] = useState([]);

    useEffect(() => {
        // Retrieve stored data from localStorage
        const storedData =
            JSON.parse(localStorage.getItem('operationsFormData')) || [];
        const selectedTask = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (selectedTask) {
            setOperationData(selectedTask);
            setToolDetails(selectedTask.toolDetails);
        }
    }, [id]);

    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card p-4'>
                    <table className='table table-bordered'>
                        <tbody>
                            <tr>
                                <th className='fw-bold text-muted w-25'>
                                    Operation
                                </th>
                                <td className='text-muted'>
                                    {operationData?.operation}
                                </td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>
                                    Is Active
                                </th>
                                <td className='text-muted'>
                                    {operationData?.isActive ? 'Yes' : 'No'}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className='card py-3 px-3 mt-2'>
                    <h5 className='text-muted'>Tool Details</h5>
                    <div
                        className='table-container'
                        style={{ overflowX: 'auto', width: '100%' }}
                    >
                        <table class='table table-striped table-bordered table-hover custom-table'>
                            <thead>
                                <tr>
                                    <th>Tool</th>
                                </tr>
                            </thead>
                            <tbody>
                                {toolDetails?.length > 0 ? (
                                    toolDetails.map((contact, index) => (
                                        <tr key={index}>
                                            <td>{contact.tool}</td>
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

export default ViewOperation;
