import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb.jsx";
import { useNavigate, useParams } from "react-router-dom";
import useFetchById from "../../../../utils/useFetchById.js";
import formatDateTime from "../../../../utils/formatDateTime.js"
import Loader from "../../../../components/common/CustomLoader/Loader.jsx";

const ViewStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "student_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
    include: [
      {
        model: "branch_masters",
        as: "branch_masters",
        where: {
          is_active: true,
        },
      },
      {
        model: "floor_masters",
        as: "floor_masters",
        where: {
          is_active: true,
        },
      },
    ],
  };

  const {
    data: userData,
    loading,
    error,
  } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (userData && Array.isArray(userData) && userData?.length > 0) {
      const user = userData[0];
      setFormData({
        branch_name: user?.branch_masters?.branch_name || "N/A",
        floor_name: user?.floor_masters?.floor_name || "N/A",
        student_code: user?.student_code || "N/A",
        full_name: user?.full_name || "N/A",
        mobile_number: user?.mobile_number || "N/A",
        email_id: user?.email_id || "N/A",
        dob: user?.dob || "N/A",
        gender: user?.gender || "N/A",
        address: user?.address || "N/A",
        joining_date: user?.joining_date || "N/A",
        status: user?.status || "N/A",
        is_active: user?.is_active == true ? 'Active': 'Inactive' || "N/A",
        created_at: user?.createdAt || "NA",
        updated_at: user?.updatedAt || "NA",
      });
    }
  }, [userData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="mb-3 d-flex justify-content-end">
          <button
            type="button"
            onClick={() => navigate("/student-masters")}
            className="btn btn-secondary"
            style={{ width: "100px", fontSize: "13px" }}>
            {"Back"}
          </button>
        </div>
        <div className="card py-3 px-3">
          <div className="row">
            {/* Left Column */}
            <div className="col-md-6">
              <div className="table-responsive">
                <table className="table table-bordered">
                  {loading && <Loader color="blue" size={70} blur={true} />}
                  <tbody>
                    <tr>
                      <td className="fw-bold text-muted">Branch Name</td>
                      <td>{formData?.branch_name}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Floor Name</td>
                      <td>{formData?.floor_name}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Student Code</td>
                      <td>{formData?.student_code}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Full Name</td>
                      <td>{formData?.full_name}</td>
                    </tr>
                    <tr>
                      <th className="fw-bold text-muted">Created At</th>
                      <td className="text-muted">
                        {formatDateTime(formData?.created_at)}
                      </td>
                    </tr>
                    <tr>
                      <th className="fw-bold text-muted">Updated At</th>
                      <td className="text-muted">
                        {formatDateTime(formData?.updated_at)}
                      </td>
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
                      <td className="fw-bold text-muted">E-Mail</td>
                      <td>{formData?.email_id}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Mobile Number</td>
                      <td>{formData?.mobile_number}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Gender</td>
                      <td>{formData?.gender}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">DOB</td>
                      <td>{formData?.dob}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Joining Date</td>
                      <td>{formData?.joining_date}</td>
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

export default ViewStudent;
