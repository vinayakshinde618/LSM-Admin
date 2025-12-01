import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useParams } from "react-router-dom";
import useFetchById from "../../../../utils/useFetchById";

const ViewUser = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState([]);

  const payload = {
    modelName: "user_masters",
    schema: "public",
    whereCondition: { id: parseInt(id) },
    relations: [
      {
        module: "organization_masters",
        moduleAs: "organization",
      },
      {
        module: "role_masters",
        moduleAs: "role",
      },
      {
        module: "branch_masters",
        moduleAs: "branch",
      },
    ],
  };

  const {
    data: userData,
    loading,
    error,
  } = useFetchById("/getUserById", payload);

  useEffect(() => {
    if (userData && Array.isArray(userData) && userData?.length > 0) {
      const user = userData[0];
      setFormData({
        organization_name: user?.organization?.organization_name || "N/A",
        role_name: user?.role?.role_name || "N/A",
        branch_name: user?.branch?.branch_name || "N/A",
        first_name: user?.first_name || "N/A",
        last_name: user?.last_name || "N/A",
        email_id: user?.email_id || "N/A",
        mobile_number: user?.mobile_number || "N/A",
        is_active: user?.is_active || "N/A",
      });
    }
  }, [userData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="card py-3 px-3">
          <div className="row">
            {/* Left Column */}
            <div className="col-md-6">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td className="fw-bold text-muted">First Name</td>
                      <td>{formData?.first_name}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Last Name</td>
                      <td>{formData.last_name}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Role</td>
                      <td>{formData?.role_name}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Branch</td>
                      <td>{formData?.branch_name}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-md-6">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td className="fw-bold text-muted">Organization</td>
                      <td>{formData?.organization_name}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">E-Mail</td>
                      <td>{formData?.email_id}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Mobile Number</td>
                      <td>{formData?.mobile_number}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Status</td>
                      <td>{formData?.is_active}</td>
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

export default ViewUser;
