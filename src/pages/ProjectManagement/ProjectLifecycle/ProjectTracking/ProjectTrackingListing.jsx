import React from 'react'
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';


const ProjectTrackingListing = () => {
    const data = [
        {
            plant: 'LL I-Make Plant',
            projectNumber: 'PRJ250027',
            soNumber: 'LL-LogicARohit',
            projectManager: 'Rohit Bhujbal LL'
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
                     <div className='action-links'>
                         <a href='#view' className='view-link'>
                             View
                         </a>{' '}
                         |{' '}
                         <a href='#edit' className='edit-link'>
                             Edit
                         </a>
                     </div>
                 </div>
             ),
         },
         { key: 'projectNumber', label: 'Project Number' },
         { key: 'soNumber', label: 'SO Number (Project Name)' },
         { key: 'projectManager', label: 'Project Manager' },
     ];

     const filterableColumns = [
         'plant',
         'projectNumber',
         'soNumber',
         'projectManager',
     ];
  return (
      <>
          <CustomBreadcrumb />
          <div className='maincontainerwrapper'>
              <div className='card py-3 px-3'>
                  <CustomTable
                      columns={columns}
                      showFilters={true}
                      data={data}
                      filterableColumns={filterableColumns}
                      bordered={true}
                  />
              </div>
          </div>
      </>
  );
}

export default ProjectTrackingListing