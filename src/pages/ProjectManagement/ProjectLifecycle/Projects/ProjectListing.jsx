import React, { useEffect, useState } from 'react'
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb'
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';

const ProjectListing = () => {
     const navigate = useNavigate();
      const [projectData, setProjectData] = useState([]);
     
         useEffect(() => {
             // Fetch data from localStorage
             const storedData = localStorage.getItem('projectData');
             if (storedData) {
                 setProjectData(JSON.parse(storedData)); // Directly set the parsed array
             }
         }, []);
     const data = [
         {
             projectplant: 'LL I-Make Plant',
             projectNumber: 'PRJ250027',
             soNumber: 'LL-LogicARohit',
             currentPhase: 'LL Gate 3',
             incompleteGates: ['LL Gate 1', 'LL Gate 2', 'LL Gate 3'],
             initiateClosure: 'Yes',
         },
     ];
    const columns = [
        {
            key: 'plant',
            label: 'Plant',
            render: (row) => (
                <div className='row-action-container'>
                    <span className='fw-bold fs-13'>{row.plant}</span>
                    <br />
                    <span className='action-text'>Action</span>
                    <div className='action-links fw-bold'>
                        <a
                            href='#view'
                            className='view-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(`/projects/view-project/${row.id}`); // Navigate with ID
                            }}
                        >
                            View
                        </a>
                        {'   '}|{'   '}
                        <a
                            href='#edit'
                            className='edit-link text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevent default anchor behavior
                                navigate(`/projects/update-project/${row.id}`); // Navigate with ID
                            }}
                        >
                            Edit
                        </a>
                    </div>
                </div>
            ),
        },
        { key: 'poNumber', label: 'Project Number' },
        { key: 'soNumber', label: 'SO Number (Project Name)' },
        { key: 'currentPhase', label: 'Current Phase' },
        {
            key: 'incompleteGates',
            label: 'Incomplete Gates',
            render: (row) => {
                // Ensure incompleteGates is an array, or default to an empty array
                const gates = Array.isArray(row.incompleteGates)
                    ? row.incompleteGates
                    : [];
                return (
                    <ul>
                        {gates.map((gate, index) => (
                            <li key={index} className='dotted-point'>
                                {gate}
                            </li>
                        ))}
                    </ul>
                );
            },
        },
        {
            key: 'initiateClosure',
            label: 'Initiate Closure',
            render: (row) =>
                row.initiateClosure === true ? (
                    <button
                        class='btn btn-primary'
                        style={{ fontSize: '13px' }}
                    >
                        INITIATE CLOSURE
                    </button>
                ) : (
                    'No Action'
                ),
        },
    ];

    const filterableColumns = ['plant', 'poNumber', 'soNumber'];
   

  return (
      <>
          <CustomBreadcrumb>
              <button
                  class='btn btn-primary font-size-13'
                  onClick={() => navigate('/projects/create-project')}
              >
                  {' '}
                  + Add New Project
              </button>
          </CustomBreadcrumb>
          <div className='maincontainerwrapper'>
              <div className='card py-3 px-3'>
                  <CustomTable
                      columns={columns}
                      showFilters={true}
                      data={projectData}
                      filterableColumns={filterableColumns}
                      bordered={true}
                  />
              </div>
          </div>
      </>
  );
}

export default ProjectListing