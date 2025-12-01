import React, { useEffect, useState } from 'react'
import CustomBreadcrumb from '../../../components/common/Breadcrumb/Breadcrumb';
import { useParams } from 'react-router-dom';

const ViewCustomer = () => {
      const { id } = useParams();
     const [customerData, setCustomerData] = useState({});
     useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('clientsFormData')) || [];
        const foundCustomer = storedData?.find(
            (customer) => customer.id === parseInt(id)
        );
         if (foundCustomer) {
             setCustomerData(foundCustomer);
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
                                              Customer Name
                                          </td>
                                          <td>
                                              {customerData.customerName ||
                                                  '--'}
                                          </td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              Customer Code
                                          </td>
                                          <td>
                                              {customerData.customerCode ||
                                                  '--'}
                                          </td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              GSTIN Number
                                          </td>
                                          <td>{customerData.gstin || '--'}</td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              Address
                                          </td>
                                          <td>
                                              {customerData.address || '--'}
                                          </td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              Country
                                          </td>
                                          <td>
                                              {customerData.country || '--'}
                                          </td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              State
                                          </td>
                                          <td>{customerData.state || '--'}</td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              City
                                          </td>
                                          <td>{customerData.city || '--'}</td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              Pincode
                                          </td>
                                          <td>
                                              {customerData.pincode || '--'}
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
                                              Contact Person Name
                                          </td>
                                          <td>
                                              {customerData.contactPerson ||
                                                  '--'}
                                          </td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              Contact Person Mobile Number
                                          </td>
                                          <td>
                                              {customerData.contactMobile ||
                                                  '--'}
                                          </td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              Contact Person E-Mail
                                          </td>
                                          <td>
                                              {customerData.contactEmail ||
                                                  '--'}
                                          </td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              Phone Number
                                          </td>
                                          <td>
                                              {customerData.phoneNumber || '--'}
                                          </td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              Mobile Number
                                          </td>
                                          <td>
                                              {customerData.mobileNumber ||
                                                  '--'}
                                          </td>
                                      </tr>
                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              E-Mail
                                          </td>
                                          <td>{customerData.email || '--'}</td>
                                      </tr>

                                      <tr>
                                          <td className='fw-bold text-muted'>
                                              Status
                                          </td>
                                          <td>
                                              {customerData.status == true
                                                  ? 'Active'
                                                  : 'InActive'}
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
}

export default ViewCustomer