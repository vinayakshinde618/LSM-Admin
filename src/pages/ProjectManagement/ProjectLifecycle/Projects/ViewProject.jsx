import React, { useEffect, useState } from 'react'
import TabsStepper from '../../../../components/common/TabsStepper/TabsStepper';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';
import feather from 'feather-icons';
import { Calendar, CheckCircle, ChevronDown, ChevronUp, Clock, MoreVertical, Star, Target, User } from 'react-feather';

const ViewProject = () => {
     const { id } = useParams();
     const [projectData,setProjectData] = useState({});
     const [teamMember, setTeamMember] = useState([]);
     const [taskData,setTaskData] = useState([]);
      const [isOpen, setIsOpen] = useState({});
      const toggleCard = (taskId) => {
          setIsOpen((prev) => ({
              ...prev,
              [taskId]: !prev[taskId],
          }));
      };
    const steps = [
        'Project Details',
        'Project Team',
        'Project Status',
        'Chat Feature',
    ];
     const cards = [
         {
             id: 'S1',
             title: 'Step 1: Initial Review', // Main Step Title
             tasks: [
                 // Subtitles (Tasks within Step)
                 {
                     id: 'T250023',
                     title: 'Test Task 11',
                     fromTeam: 'LL Team',
                     toTeam: 'LL Team',
                     assignedBy: 'LL Rahul LL Malani',
                     type: 'External Complaint',
                     status: 'Open',
                 },
                 {
                     id: 'T250024',
                     title: 'Test Task 12',
                     fromTeam: 'LL Team',
                     toTeam: 'LL Team',
                     assignedBy: 'LL Rahul LL Malani',
                     type: 'External Complaint',
                     status: 'Open',
                 },
             ],
         },
         {
             id: 'S2',
             title: 'Step 2: Approval Process',
             tasks: [
                 {
                     id: 'T250025',
                     title: 'Test Task 13',
                     fromTeam: 'LL Team',
                     toTeam: 'LL Team',
                     assignedBy: 'LL Rahul LL Malani',
                     type: 'Internal Review',
                     status: 'In Progress',
                 },
                 {
                     id: 'T250026',
                     title: 'Test Task 14',
                     fromTeam: 'LL Team',
                     toTeam: 'LL Team',
                     assignedBy: 'LL Rahul LL Malani',
                     type: 'Approval Required',
                     status: 'Pending',
                 },
             ],
         },
     ];

    const renderStepContent = (step) => {
        switch (step) {
            case 0:
                return (
                    <>
                        <div className='container mt-4'>
                            <div className='row d-flex flex-column flex-md-row'>
                                {/* Left Section - 70% on large screens, 100% on small screens */}
                                <div className='col-md-8'>
                                    <div className='border-bottom'>
                                        <div className='d-flex justify-content-between align-items-center font-size-13'>
                                            <span className='text-muted'>
                                                Projects In Progress
                                            </span>
                                            <span className='text-muted'>
                                                33/55 Tasks Completed (75%)
                                            </span>
                                        </div>

                                        <div
                                            className='progress mt-2 mb-4 progress-sm'
                                            // style={{ height: '5px' }}
                                        >
                                            <div
                                                className='progress-bar bg-primary w-75'
                                                role='progressbar'
                                                // style={{ width: '75%' }}
                                                aria-valuenow='75'
                                                aria-valuemin='0'
                                                aria-valuemax='100'
                                            ></div>
                                        </div>
                                    </div>
                                    <div className='row mt-3'>
                                        <div className='col-md-6'>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    Plant
                                                </span>
                                                <span className='text-muted d-block'>
                                                    LL I-Make Plant
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    Project Type
                                                </span>
                                                <span className='text-muted d-block'>
                                                    LL-Project-RB
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    Description
                                                </span>
                                                <span className='text-muted d-block'>
                                                    test
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    Description Of Equipment
                                                </span>
                                                <span className='text-muted d-block'>
                                                    test
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    Sponsor Contact Name
                                                </span>
                                                <span className='text-muted d-block'>
                                                    RohitB
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    Planned Start Date
                                                </span>
                                                <span className='text-muted d-block'>
                                                    11-01-2025
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    Planned End Date
                                                </span>
                                                <span className='text-muted d-block'>
                                                    13-01-2025
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    Is Active
                                                </span>
                                                <span className='text-muted d-block'>
                                                    Yes
                                                </span>
                                            </div>
                                        </div>

                                        <div className='col-md-6'>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    Customer
                                                </span>
                                                <span className='text-muted d-block'>
                                                    LogicloomLA
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    PO Number/Contract
                                                </span>
                                                <span className='text-muted d-block'>
                                                    93949499
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label'>
                                                    SO Number (Project Name)
                                                </span>
                                                <span className='text-muted d-block'>
                                                    LL-RohitB
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label text-muted'>
                                                    Customer Delivery Address
                                                </span>
                                                <span className='text-muted d-block'>
                                                    Pune, Maharashtra
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label text-muted'>
                                                    Sponsor Contact Number
                                                </span>
                                                <span className='text-muted d-block'>
                                                    2392399239
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label text-muted'>
                                                    Revised Start Date
                                                </span>
                                                <span className='text-muted d-block'>
                                                    NA
                                                </span>
                                            </div>
                                            <div className='mb-4'>
                                                <span className='custom-label text-muted'>
                                                    Revised End Date
                                                </span>
                                                <span className='text-muted d-block'>
                                                    NA
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-4 mt-4 mt-md-0'>
                                    <div className='row mb-4 ms-3'>
                                        <div className='col-12 d-flex flex-column align-items-start text-start'>
                                            <div
                                                className='avatar-text mb-3 bg-secondary-subtle'
                                            >
                
                                                <CheckCircle className='custom-icon text-primary' />
                                            </div>
                                            <div>
                                                <label className='custom-label'>
                                                    Project Number:
                                                </label>{' '}
                                                <span className='text-muted'>
                                                    PRJ250030
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Project Manager Section */}
                                    <div className='row mt-4 mb-4 ms-3'>
                                        <div className='col-12 d-flex flex-column align-items-start text-start'>
                                            <div
                                                className='avatar-text mb-3 bg-info-subtle'
                                            >
                                                <User className='custom-icon text-info' />
                                            </div>
                                            <div>
                                                <p>
                                                    <label className='custom-label'>
                                                        Project Manager:
                                                    </label>{' '}
                                                    Rohit Bhujbal LL
                                                </p>
                                                <p>
                                                    <label className='custom-label'>
                                                        Project Co-ordinator:
                                                    </label>{' '}
                                                    Rohit Bhujbal
                                                </p>
                                                <p>
                                                    <label className='custom-label'>
                                                        Sales Responsible:
                                                    </label>{' '}
                                                    Rohit Bhujbal
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Planned Efforts Section */}
                                    <div className='row mt-4 mb-4 ms-3'>
                                        <div className='col-12 d-flex flex-column align-items-start text-start'>
                                            <div
                                                className='avatar-text mb-3 bg-success-subtle'
                                            >
                                                <Target className='custom-icon text-success' />
                                            </div>
                                            <div>
                                                <p>
                                                    <label className='custom-label'>
                                                        Planned Efforts (Hrs.):
                                                    </label>{' '}
                                                    44
                                                </p>
                                                <p>
                                                    <label className='custom-label'>
                                                        Target Cost:
                                                    </label>{' '}
                                                    200000
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Delivery Section */}
                                    <div className='row mt-4 mb-4 ms-3'>
                                        <div className='col-12 d-flex flex-column align-items-start text-start'>
                                            <div
                                                className='avatar-text mb-3 bg-warning-subtle'
                                            >
                                                <Clock className='custom-icon text-warning' />
                                            </div>
                                            <div>
                                                <p>
                                                    <label className='custom-label'>
                                                        Orig. Delivery (As Per
                                                        OA):
                                                    </label>{' '}
                                                    25-02-2025
                                                </p>
                                                <p>
                                                    <label className='custom-label'>
                                                        Revised Delivery Date:
                                                    </label>{' '}
                                                    NA
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                );
            case 1:
                return (
                    <>
                        <p className='d-flex justify-content-center align-items-center fw-bold text-muted text-center'>
                            No team selected yet for this project
                        </p>
                    </>
                );
            case 2:
                return (
                    <>
                        <div className='container mt-4'>
                            <div className='row d-flex flex-column flex-md-row'>
                                {/* Left Section - 70% on large screens, 100% on small screens */}
                                <div className='col-md-8'>
                                    {cards.map((step) => (
                                        <div
                                            className='card mb-3'
                                            key={step.id}
                                            style={{
                                                border: 'none',
                                                boxShadow: 'none',
                                            }}
                                        >
                                            <div
                                                className='card-header bg-white d-flex justify-content-between align-items-center mb-2'
                                                onClick={() =>
                                                    toggleCard(step.id)
                                                }
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <h4 className='card-title py-2 px-2 text-muted'>
                                                    {step.title}
                                                </h4>
                                                {isOpen[step.id] ? (
                                                    <ChevronUp className='custom-icon' />
                                                ) : (
                                                    <ChevronDown className='custom-icon' />
                                                )}
                                            </div>
                                            {isOpen[step.id] &&
                                                step.tasks.map((task) => (
                                                    <div
                                                        className='complaint-card'
                                                        key={task.id}
                                                    >
                                                        <div className='card-body d-flex align-items-center justify-content-between p-2 gap-2'>
                                                            <div className='d-flex align-items-center gap-2'>
                                                                <Star className='custom-icon' />

                                                                {/* Title & Status */}
                                                                <div>
                                                                    <h6 className='fw-bold text-dark m-0'>
                                                                        {
                                                                            task.title
                                                                        }
                                                                        <span className='badge bg-success-subtle text-success ms-2'>
                                                                            Completed
                                                                        </span>
                                                                    </h6>
                                                                    <p className='mb-0 text-muted small mt-1'>
                                                                        <strong>
                                                                            Start
                                                                            On:
                                                                        </strong>{' '}
                                                                        Not Set
                                                                        <br />
                                                                        <strong>
                                                                            End
                                                                            On:
                                                                        </strong>{' '}
                                                                        Not Set
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            {/* Right Section (Owner + More Options) */}
                                                            <div className='d-flex align-items-center gap-2'>
                                                                <span
                                                                    className='badge'
                                                                    style={{
                                                                        backgroundColor:
                                                                            '#ddf1f4',
                                                                        color: '#007b8f',
                                                                    }}
                                                                >
                                                                    Owner: Rahul
                                                                    Malani
                                                                </span>
                                                                <button
                                                                    type='button'
                                                                    className='btn btn-light border rounded-circle d-flex align-items-center justify-content-center p-1'
                                                                    style={{
                                                                        width: '30px',
                                                                        height: '30px',
                                                                    }}
                                                                >
                                                                    <MoreVertical className='custom-icon' />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                        </div>
                                    ))}
                                </div>
                                <div className='col-md-4 mt-4 mt-md-0'>
                                    <div className='row mb-4 ms-3'>
                                        <div>
                                            <div className='d-flex justify-content-between align-items-center font-size-13'>
                                                <span className='fw-semibold text-muted'>
                                                    2 / 4 Open Tasks
                                                </span>
                                                {/* <i
                                                    data-feather='clock'
                                                    className='custom-icon text-warning'
                                                ></i> */}
                                                <Clock className='custom-icon text-warning' />
                                            </div>

                                            <div
                                                className='progress mt-2 mb-4'
                                                style={{ height: '3px' }}
                                            >
                                                <div
                                                    className='progress-bar bg-warning w-25'
                                                    role='progressbar'
                                                    // style={{ width: '75%' }}
                                                    aria-valuenow='75'
                                                    aria-valuemin='0'
                                                    aria-valuemax='100'
                                                ></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className='d-flex justify-content-between align-items-center font-size-13'>
                                                <span className='fw-semibold text-muted'>
                                                    7 / 7 Days Left
                                                </span>
                                                {/* <i
                                                    data-feather='calendar'
                                                    className='custom-icon text-warning'
                                                ></i> */}
                                                <Calendar className='custom-icon text-warning' />
                                            </div>

                                            <div
                                                className='progress mt-2 mb-4'
                                                style={{ height: '3px' }}
                                            >
                                                <div
                                                    className='progress-bar bg-success w-75'
                                                    role='progressbar'
                                                    // style={{ width: '75%' }}
                                                    aria-valuenow='75'
                                                    aria-valuemin='0'
                                                    aria-valuemax='100'
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                );
            case 3:
                return (
                    <>
                        
                            <div className='mb-3 d-flex align-items-center'>
                                <div className='form-check form-switch'>
                                    <input
                                        className='form-check-input'
                                        name='chatEnabled'
                                        type='checkbox'
                                    />
                                </div>

                                <label className='form-label me-2 custom-label'>
                                    Chat Enabled?
                                </label>
                            </div>
                    </>
                );
            default:
                return null;
        }
    };

  return (
      <>
          <CustomBreadcrumb />
          <div className='maincontainerwrapper'>
              <div className='card'>
                  <TabsStepper
                      steps={steps}
                      renderStepContent={renderStepContent}
                      //   onSubmit={handleSubmit}
                      showSubmitButton={false}
                  />
              </div>
          </div>
      </>
  );
}

export default ViewProject