import React from 'react'
import CustomBreadcrumb from '../../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../../components/common/CustomTable/CustomTable';

const InitiateClosureListing = () => {
     const data = [
         {
             soNumber: 'LL-LogicARohit',
             projectNumber: '9695694964',
             projectManager: 'LL-Rohit',
             officialEmail: 'logicloom@gmail.com',
             status: 'No set',
             isChildProject: 'No',
             initiateClosure: 'Yes',
         },
     ];
     const columns = [
         {
             key: 'soNumber',
             label: 'SO Number (Project Name)',
         },
         { key: 'projectNumber', label: 'PO Number/Contract' },
         { key: 'projectManager', label: 'Project Manager' },
         { key: 'officialEmail', label: 'Official Email Id' },
         {
             key: 'status',
             label: 'Status',
         },
         {
             key: 'isChildProject',
             label: 'Is Child Project ?',
         },
         {
             key: 'initiateClosure',
             label: 'Initiate Closure',
             render: (row) =>
                 row.initiateClosure === 'Yes' ? (
                     <button
                         class='btn btn-primary'
                         style={{ fontSize: '11px' }}
                     >
                         INITIATE CLOSURE
                     </button>
                 ) : (
                     'No Action'
                 ),
         },
     ];
      const filterableColumns = [
          'soNumber',
          'projectNumber',
          'projectManager',
          'officialEmail',
          'status',
          'isChildProject',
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

export default InitiateClosureListing