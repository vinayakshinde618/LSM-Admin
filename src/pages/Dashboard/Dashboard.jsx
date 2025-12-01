import { GridContainer } from "../../components/common/Gridcontainer/Gridcontainer";
import CustomBreadcrumb from "../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../components/common/CustomTable/CustomTable";
import feather from 'feather-icons';
import { useEffect } from "react";

const Dashboard = () => {
     useEffect(() => {
             feather.replace(); // Initialize Feather icons
     }, []);
    const gridData = [
        {
            title: 'Live Projects',
            count: '6',
            badge: '0',
            status: 'Projects runnig on late',
        },
        {
            title: 'Inprocess Job Card',
            count: '2',
            badge: '0',
            status: 'Process Delayed',
        },
        {
            title: 'Due Maintenance - This Week',
            count: '5',
            badge: '21',
            status: 'Due Tasks',
        },
        {
            title: 'Pending Tasks',
            count: '5',
            badge: '1',
            status: 'Delayed Tasks',
        },
    ];

    const columns = [
        {
            key: 'drawing_number',
            label: 'Drawing Number',
            render: (row) => (
                <>
                    <span className='fw-bold text-muted'>
                        {row.drawing_number}
                    </span>
                    {/* <br></br>
                    <span className='font-size-11'>Plant: {row.plant}</span> */}
                </>
            ),
        },
        { key: 'description', label: 'Description' },
        { key: 'qty', label: 'Quantity' },
        { key: 'memo_number', label: 'Memo Number' },
        { key: 'new_modified', label: 'New/Modified' },
        {
            key: 'status',
            label: 'Status (%)',

            render: (row) => {
                const statusValue = parseInt(row.status);

                return (
                    <>
                        <span>{statusValue}% Completed</span>
                        <div
                            className='progress mt-1'
                            style={{ height: '5px' }}
                        >
                            <div
                                className='progress-bar bg-success'
                                role='progressbar'
                                style={{
                                    width: `${statusValue}%`,
                                    height: '5px',
                                }}
                                aria-valuenow={statusValue}
                                aria-valuemin='0'
                                aria-valuemax='100'
                            ></div>
                        </div>
                    </>
                );
            },
        },
    ];
     const column1 = [
         {
             key: 'gate',
             label: 'GATE',
             render: (row) => (
                 <>
                     <span className='fw-bold text-muted'>{row.gate}</span>
                     <br></br>
                     <span className='font-size-11'>
                         Project: {row.project}
                     </span>
                 </>
             ),
         },
         { key: 'task', label: 'TASK' },
         { key: 'plannedstartdate', label: 'PLANNED START DATE' },
         { key: 'plannedenddate', label: 'PLANNED END DATE' },
         { key: 'sendreminder', label: 'SEND REMINDER' },
         {
             key: 'status',
             label: 'STATUS',
             render: (row) => (
                 <>
                     <span className='fs-11 text-primary badge px-2 py-2 card-span'>
                         {row.status}
                     </span>
                 </>
             ),
         },
     ];
    const data = [
        {
            drawing_number: '075-PM-1611005-RTT-TR5',
            description: '3-4 FLANGR FIXTURE',
            qty: 1,
            memo_number: 31,
            new_modified: 'NEW',
            status: '15% Completed',
        },
        {
            drawing_number: '076-PM-1611006-RTT-TR6',
            description: '2-3 PIPE SUPPORT',
            qty: 2,
            memo_number: 32,
            new_modified: 'MODIFIED',
            status: '70% Completed',
        },
        {
            drawing_number: '077-PM-1611007-RTT-TR7',
            description: '1-2 BOLT ASSEMBLY',
            qty: 3,
            memo_number: 33,
            new_modified: 'NEW',
            status: '30% Completed',
        },
        {
            drawing_number: '076-PM-1611006-RTT-TR8',
            description: '3-4 PIPE SUPPORT',
            qty: 4,
            memo_number: 34,
            new_modified: 'MODIFIED',
            status: '20% Completed',
        },
        {
            drawing_number: '077-PM-1611007-RTT-TR9',
            description: '4-5 BOLT ASSEMBLY',
            qty: 5,
            memo_number: 35,
            new_modified: 'NEW',
            status: '50% Completed',
        },
        {
            drawing_number: '077-PM-1611007-RTT-TR10',
            description: '5-6 BOLT ASSEMBLY',
            qty: 6,
            memo_number: 36,
            new_modified: 'MODIFIED',
            status: '90% Completed',
        },
    ];
    const data1 = [
        {
            gate: 'LL Gate 3',
            project: 'LL-LogicAR',
            task: 'Interfacing',
            plannedstartdate: 'Not Set',
            plannedenddate: 'Not Set',
            sendreminder: 'Yes',
            status: 'open',
        },
    ];
    const complaints = [
        {
            id: 'T250023',
            title: 'Demo testing by shubham',
            assignedTo: 'LL Rahul LL Malani',
            type: 'External Complaint',
            status: 'Open',
        },
        {
            id: 'T250024',
            title: 'Demo testing by Raj',
            assignedTo: 'LL Suresh LL Kumar',
            type: 'External Complaint',
            status: 'Open',
        },
        {
            id: 'T250024',
            title: 'Demo testing by Raj',
            assignedTo: 'LL Suresh LL Kumar',
            type: 'External Complaint',
            status: 'close',
        },
        {
            id: 'T250025',
            title: 'Demo testing by shubham for error validation',
            assignedTo: 'LL Suresh LL Kumar',
            type: 'External Complaint',
            status: 'close',
        },
    ];
     const tasks = [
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
     ];
    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <GridContainer items={gridData} columns={4} />
                <div className='card py-3 px-3 mb-3'>
                    <h4 className='card-title py-3 px-2 text-muted'>
                        Project Tracker
                    </h4>

                    <div className='table-wrapper'>
                        <CustomTable
                            columns={columns}
                            data={data}
                            showFilters={false}
                        />
                    </div>
                </div>
                <div className='mb-3'>
                    <div className='row g-3'>
                        {' '}
                        {/* 'g-3' adds gap between columns */}
                        <div className='col-12 col-sm-12 col-md-12 col-lg-7 col-xl-7'>
                            <div className='card'>
                                <div className='card-header bg-white'>
                                    {' '}
                                    <h4 className='card-title py-2 px-2 text-muted'>
                                        Gate wise status
                                    </h4>
                                </div>
                                <div className='card-body'></div>
                            </div>
                        </div>
                        <div className='col-12 col-sm-12 col-md-12 col-lg-5 col-xl-5'>
                            <div className='card'>
                                <div className='card-header bg-white'>
                                    <h4 className='card-title py-2 px-2 text-muted'>
                                        Historical Data
                                    </h4>
                                </div>
                                <div className='card-body'></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='card py-3 px-3 mb-3'>
                    <div className='table-wrapper'>
                        <div className='d-flex justify-content-between align-items-center px-2'>
                            <h4 className='card-title py-3 px-2 text-muted'>
                                Project Pending Task
                            </h4>
                            <div className='d-flex align-items-center'>
                                <i
                                    data-feather='briefcase'
                                    className='me-2'
                                ></i>{' '}
                                <label className='text-muted me-2 fw-bold font-size-11'>
                                    PROJECT:
                                </label>
                                <select className='form-select form-select-sm'>
                                    <option>LL-LOGICAROHIT</option>
                                    <option>Project 1</option>
                                    <option>Project 2</option>
                                </select>
                            </div>
                        </div>
                        <CustomTable
                            columns={column1}
                            data={data1}
                            showFilters={false}
                        />
                    </div>
                </div>
                <div className='row g-3'>
                    {' '}
                    <div className='col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6'>
                        <div className='card'>
                            <div className='card-header bg-white'>
                                {' '}
                                <h4 className='card-title py-2 px-2 text-muted'>
                                    Task Assign To Me
                                </h4>
                            </div>
                            <div className='card-body custom-scrollbar'>
                                <div className='complaint-list'>
                                    {tasks.map((task, index) => (
                                        <div
                                            className='complaint-card'
                                            key={index}
                                        >
                                            <div className='card-body d-flex align-items-center justify-content-between p-2 gap-2'>
                                                <div
                                                    className='complaint-info font-size-11 flex-shrink-1 overflow-hidden text-truncate'
                                                    style={{ minWidth: 0 }}
                                                >
                                                    <div className=''>
                                                        <h6 className='fw-bold mb-1 text-muted text-truncate text-ellipsis'>
                                                            {task.title}
                                                        </h6>
                                                        <span className='complaint-id ms-2 text-danger'>
                                                            {task.id}
                                                        </span>
                                                    </div>

                                                    <p className='mb-0 text-muted'>
                                                        <span>From Team:</span>{' '}
                                                        {task.fromTeam} <br />
                                                        <span>
                                                            To Team:
                                                        </span>{' '}
                                                        {task.toTeam} <br />
                                                        <span>
                                                            Assigned By:
                                                        </span>{' '}
                                                        {task.assignedBy}
                                                    </p>
                                                </div>

                                                <div className='d-flex align-items-center flex-grow-0 text-muted small'>
                                                    <span className='me-2 text-nowrap'>
                                                        {task.type}
                                                    </span>
                                                    <span className='fs-11 text-primary badge px-2 py-2 card-span'>
                                                        {task.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='col-12 col-sm-12 col-md-12 col-lg-6 col-xl-6'>
                        <div className='card'>
                            <div className='card-header bg-white'>
                                <h4 className='card-title py-2 px-2 text-muted'>
                                    External Customer Complaint
                                </h4>
                            </div>
                            <div className='card-body custom-scrollbar'>
                                <div className='complaint-list'>
                                    {complaints.map((complaint, index) => (
                                        <div
                                            className='complaint-card'
                                            key={index}
                                        >
                                            <div className='card-body d-flex align-items-center justify-content-between p-2 gap-2'>
                                                <div className='complaint-info font-size-11 me-auto flex-shrink-1 overflow-hidden text-truncate'>
                                                    <h6 className='fw-bold mb-1 text-muted text-truncate text-ellipsis'>
                                                        {complaint.title}
                                                    </h6>
                                                    <span className='complaint-id'>
                                                        {complaint.id}
                                                    </span>
                                                    <p className='mb-1 assigned-to text-muted'>
                                                        <span>
                                                            Assigned To:
                                                        </span>{' '}
                                                        {complaint.assignedTo}
                                                    </p>
                                                </div>
                                                <div className='d-flex align-items-center flex-nowrap text-muted font-size-13'>
                                                    <span className='me-2 text-nowrap'>
                                                        {complaint.type}
                                                    </span>
                                                    <span className='fs-11 text-primary badge px-2 py-2 card-span'>
                                                        {complaint.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Dashboard;
