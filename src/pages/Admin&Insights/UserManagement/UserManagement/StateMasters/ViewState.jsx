import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../../utils/useFetchById";
import formatDateTime from "../../../../utils/formatDateTime.js"
import Loader from "../../../../components/common/CustomLoader/Loader";

const ViewState = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "state_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
    include: [
      {
        model: "country_masters",
        as: "country",
        where: {
          is_active: "Active",
        },
      },
      {
        model: "user_masters",
        as: "createdBy",
        where: {
          is_active: "Active",
        },
      },
      {
        model: "user_masters",
        as: "updatedBy",
        where: {
          is_active: "Active",
        },
      },
    ],
  };

  const {
    data: stateData,
    loading,
    error,
  } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (stateData && Array.isArray(stateData) && stateData?.length > 0) {
      const state = stateData[0];
      setFormData({
        country_name: state?.country?.country_name || "NA",
        state_name: state?.state_name || "NA",
        state_code: state?.state_code || "NA",
        is_active: state?.is_active || "NA",
        created_at: state?.createdAt || "NA",
        updated_at: state?.updatedAt || "NA",
      });
    }
  }, [stateData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="mb-3 d-flex justify-content-end">
          <button
            type="button"
            onClick={() => navigate("/state-masters")}
            className="btn btn-secondary"
            style={{ width: "100px", fontSize: "13px" }}>
            {"Back"}
          </button>
        </div>
        <div className="card p-4">
          <div className="row">
            <div className="col-md-6">
              <table className="table table-bordered">
                {loading && <Loader color="blue" size={80} blur={true} />}
                <tbody>
                  <tr>
                    <th className="fw-bold text-muted w-25">Country</th>
                    <td className="text-muted">{formData?.country_name}</td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted w-25">State</th>
                    <td className="text-muted">{formData?.state_name}</td>
                  </tr>
                   <tr>
                    <th className="fw-bold text-muted w-25">State Code</th>
                    <td className="text-muted">{formData?.state_code}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="col-md-6">
              <table className="table table-bordered">
                <tbody>
                   <tr>
                    <th className="fw-bold text-muted">Status</th>
                    <td className="text-muted">{formData?.is_active}</td>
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
        </div>
      </div>
    </>
  );
};

export default ViewState;
