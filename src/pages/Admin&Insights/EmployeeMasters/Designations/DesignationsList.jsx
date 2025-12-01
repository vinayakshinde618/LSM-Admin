import React, { useEffect, useState } from 'react'
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';

const DesignationsList = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
 useEffect(() => {
     const storedData =
         JSON.parse(localStorage.getItem('designationFormData')) || [];
     setData(storedData);
 }, []);
  // const data = [
  //     {
  //         designation: 'LogicloomLA',
  //         isActive: 'Yes',
  //     },
  //     {
  //         designation: 'LogicAbsolute',
  //         isActive: 'Yes',
  //     },
  // ];
  const columns = [
      {
          key: 'designation',
          label: 'Designation',
          render: (row) => (
              <div className='row-action-container'>
                  <span className='fw-bold text-muted'>{row.designation}</span>
                  <br />
                  <div className='action-links fw-bold'>
                      <a
                          href='#view'
                          className='view-link text-muted'
                          onClick={(e) => {
                              e.preventDefault(); // Prevent default anchor behavior
                              navigate(
                                  `/designations/view-designation/${row.id}`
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
                                  `/designations/update-designation/${row.id}`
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
          key: 'isActive',
          label: 'Is Active',
          render: (row) => (row.isActive ? 'Yes' : 'No'),
      },
  ];
  const filterableColumns = ['designation', 'isActive'];
  return (
      <>
          <CustomBreadcrumb>
              <button
                  class='btn btn-primary'
                  onClick={() => navigate('/designations/create-designation')}
                  style={{ fontSize: '13px' }}
              >
                  {' '}
                  + Add New Designation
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

export default DesignationsList