import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';

const ViewGateTask = () => {
    const { id } = useParams(); // Get ID from URL params
    const navigate = useNavigate();
    const [taskData, setTaskData] = useState([]);
    const [taskDetails,setTaskDetails] = useState([]);

    useEffect(() => {
        // Retrieve stored data from localStorage
        const storedData =
            JSON.parse(localStorage.getItem('gateandtaskFormData')) || [];
        const selectedTask = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (selectedTask) {
            setTaskData(selectedTask);
            setTaskDetails(selectedTask.taskDetails);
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
                                    Gate
                                </th>
                                <td className='text-muted'>{taskData?.gate}</td>
                            </tr>
                            <tr>
                                <th className='fw-bold text-muted'>
                                    Description
                                </th>
                                <td className='text-muted'>
                                    {taskData?.description}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className='card py-3 px-3 mt-2'>
                    <h5 className='text-muted'>Task Details</h5>
                    <div
                        className='table-container'
                        style={{ overflowX: 'auto', width: '100%' }}
                    >
                        <table class='table table-striped table-bordered table-hover custom-table'>
                            <thead>
                                <tr>
                                    <th>Task Id</th>
                                    <th>Task</th>
                                    <th>Role</th>
                                    <th>% Completion</th>
                                    <th>Project Type</th>
                                    <th>Email</th>
                                    <th>Attachment Required</th>
                                    <th>Previous Approval Required</th>
                                </tr>
                            </thead>
                            <tbody>
                                {taskDetails?.length > 0 ? (
                                    taskDetails.map((contact, index) => (
                                        <tr key={index}>
                                            <td>{contact.taskid}</td>
                                            <td>{contact.task}</td>
                                            <td>{contact.role}</td>
                                            <td>{contact.completionPerc}</td>
                                            <td>{contact.projectType}</td>
                                            <td>{contact.email}</td>
                                            <td>{contact.attachment}</td>
                                            <td>{contact.isMandatory}</td>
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

export default ViewGateTask;
