import React from 'react'
import CustomBreadcrumb from '../../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';

const UploadDocumentsListing = () => {
     const navigate = useNavigate();
     const data = [
         {
             customer: 'LogicloomLA',
             soNumber: 'LL-LogicARohit',
         },
         {
             customer: 'LogicAbsolute',
             soNumber: 'LL-LogicAR',
         },
     ];
     const columns = [
         {
             key: 'customer',
             label: 'Customer',
             render: (row) => (
                 <>
                     <div className='row-action-container'>
                         <span className='fw-bold fs-13'>{row.customer}</span>
                         <br />
                         <span className='action-text'>Action</span>
                         <div className='action-links'>
                             <a href='#view' className='view-link'>
                                 View
                             </a>{' '}
                         </div>
                     </div>
                 </>
             ),
         },
         { key: 'soNumber', label: 'SO Number (Project Name)' },
     ];
     const filterableColumns = [
         'customer',
         'soNumber',
     ];
  return (
      <>
          <CustomBreadcrumb>
              <button
                  class='btn btn-primary'
                  onClick={() => navigate('/upload-documents/create-folder')}
                  style={{ fontSize: '13px' }}
              >
                  {' '}
                  + Add New Folder
              </button>
          </CustomBreadcrumb>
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

export default UploadDocumentsListing;