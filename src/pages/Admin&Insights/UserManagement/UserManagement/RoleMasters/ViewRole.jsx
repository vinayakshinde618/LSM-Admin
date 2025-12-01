import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../../utils/useFetchById";
import formatDateTime from "../../../../utils/formatDateTime.js"
import Loader from "../../../../components/common/CustomLoader/Loader";

const ViewRole = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "role_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const {
    data: roleData,
    loading,
    error,
  } = useFetchById("/getRoleById", payload);

  useEffect(() => {
    if (roleData && Array.isArray(roleData) && roleData?.length > 0) {
      const role = roleData[0];
      setFormData({
        role_name: role?.role_name || "NA",
        is_active: role?.is_active || "NA",
        created_at: role?.createdAt || "NA",
        updated_at: role?.updatedAt || "NA",
      });
    }
  }, [roleData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="mb-3 d-flex justify-content-end">
          <button
            type="button"
            onClick={() => navigate("/role-masters")}
            className="btn btn-secondary"
            style={{ width: "100px", fontSize: "13px" }}>
            {"Back"}
          </button>
        </div>
        <div className="card p-4">
          <div className="row">
            <div className="col-md-6">
              <table className="table table-bordered">
                {loading && <Loader color="blue" size={60} blur={true} />}
                <tbody>
                  <tr>
                    <th className="fw-bold text-muted w-25">Role</th>
                    <td className="text-muted">{formData?.role_name}</td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted">Status</th>
                    <td className="text-muted">{formData?.is_active}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="col-md-6">
              <table className="table table-bordered">
                <tbody>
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
        </div>
      </div>
    </>
  );
};

export default ViewRole;
