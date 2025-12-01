import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';

const ViewTeam = () => {
    const { id } = useParams();
    const [teamData, setTeamData] = useState({});
   
    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('teamFormData')) || [];
        const foundCustomer = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
        if (foundCustomer) {
            setTeamData(foundCustomer);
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
                                                Team
                                            </td>
                                            <td>{teamData.team || '--'}</td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Plant Name
                                            </td>
                                            <td>
                                                {teamData.plantName || '--'}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Business Unit
                                            </td>
                                            <td>
                                                {teamData.businessUnit || '--'}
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
                                                Head
                                            </td>
                                            <td>{teamData.head || '--'}</td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                E-Mail
                                            </td>
                                            <td>{teamData.email || '--'}</td>
                                        </tr>
                                        <tr>
                                            <td className='fw-bold text-muted'>
                                                Is Active
                                            </td>
                                            <td>
                                                {teamData.isActive == true ? 'Yes' : 'No' ||
                                                    '--'}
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

export default ViewTeam;
