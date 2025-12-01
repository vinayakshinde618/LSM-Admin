import React, { useEffect, useState } from 'react'
import CustomBreadcrumb from '../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';
import useFetchList from '../../../utils/useFetchList';

const CustomersDataListing = () => {
   const navigate = useNavigate();
    const [customerData, setCustomerData] = useState([]);

    // useEffect(() => {
    //     // Fetch data from localStorage
    //     const storedData = localStorage.getItem('clientsFormData');
    //     if (storedData) {
    //         setCustomerData(JSON.parse(storedData)); // Directly set the parsed array
    //     }
    // }, []);
     const payload = {
        modelName: "client_masters",
        schema: "public",
        search: {
          searchKeyword: "",
          field_name: [
            "client_name",
            "last_name",
            "email_id",
            "mobile_number",
            "username",
            "is_active",
            "role.role_name",
            "branch.branch_name",
          ],
        },
        pagination: {
          page: 1,
          pageSize: 10,
        },
      };
    
      const { data, loading, error } = useFetchList("/getRecords", payload);
    
   const columns = [
       {
           key: 'client_name',
           label: 'Customer Name',
           render: (row) => (
               <div className='row-action-container'>
                   <span className='fw-bold text-muted'>
                       {row.client_name}
                   </span>
                   <br />
                   <span className='action-text'>{row.address}</span>
                   <div className='action-links fw-bold'>
                       <a
                           href='#view'
                           className='view-link text-muted'
                           onClick={(e) => {
                               e.preventDefault(); // Prevent default anchor behavior
                               navigate(
                                   `/client-masters/view-client/${row.id}`
                               ); // Navigate with ID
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
                               navigate(
                                   `/client-masters/update-client/${row.id}`
                               ); // Navigate with ID
                           }}
                       >
                           Edit
                       </a>
                   </div>
               </div>
           ),
       },
       {
           key: 'customerCode',
           label: 'Customer Code',
       },
       {
           key: 'contactPerson',
           label: 'Contact Person Name',
       },
       { key: 'contactEmail', label: 'Contact Person E-Mail' },
       { key: 'gstin', label: 'GSTIN Number' },
       {
           key: 'is_active',
           label: 'Status',
           render: (row) => (row.is_active === 'Active' ? 'Active' : 'Inactive'),
       },
   ];
     const filterableColumns = [
         'client_name',
         'customerCode',
         'contactPerson',
         'contactEmail',
         'gstin',
         'is_active',
     ];
  return (
      <>
          <CustomBreadcrumb>
              <button
                  class='btn btn-primary'
                  onClick={() => navigate('/client-masters/create-client')}
                  style={{ fontSize: '13px' }}
              >
                  {' '}
                  + Add New Client
              </button>
          </CustomBreadcrumb>
          <div className='maincontainerwrapper'>
              <div className='card py-3 px-3'>
                  {/* <div className='d-flex justify-content-start mb-3'>
                      <button
                          class='btn btn-primary'
                          style={{ fontSize: '13px' }}
                      >
                          Save Report
                      </button>
                  </div> */}
                  <div className='table-wrapper'>
                      <CustomTable
                          data={data}
                          columns={columns}
                          showFilters={true}
                          filterableColumns={filterableColumns}
                          bordered={true}
                      />
                  </div>
              </div>
          </div>
      </>
  );
}

export default CustomersDataListing