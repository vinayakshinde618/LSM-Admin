import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb.jsx";
import { useNavigate, useParams } from "react-router-dom";
import useFetchById from "../../../../utils/useFetchById.js";
import formatDateTime from "../../../../utils/formatDateTime.js";
import Loader from "../../../../components/common/CustomLoader/Loader.jsx";

const ViewSeatSlot = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "seat_slot_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const { data, loading } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const slot = data[0];
      setFormData({
        slot_name: slot?.slot_name || "N/A",
        slot_type: slot?.slot_type || "N/A",
        start_time: slot?.start_time || "N/A",
        end_time: slot?.end_time || "N/A",
        is_active: slot?.is_active ? "Active" : "Inactive",
        tenant_id: slot?.tenant_id || "N/A",
        created_at: slot?.createdAt || "N/A",
        updated_at: slot?.updatedAt || "N/A",
      });
    }
  }, [data]);

  return (
    <>
      <CustomBreadcrumb />

      <div className="maincontainerwrapper">
        <div className="mb-3 d-flex justify-content-end">
          <button
            type="button"
            onClick={() => navigate("/seat-slot-masters")}
            className="btn btn-secondary"
            style={{ width: "100px", fontSize: "13px" }}
          >
            Back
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
                      <td className="fw-bold text-muted">Slot Name</td>
                      <td>{formData?.slot_name}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Slot Type</td>
                      <td>{formData?.slot_type}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Start Time</td>
                      <td>
                        {formData?.start_time !== "N/A"
                          ? formatDateTime(formData.start_time)
                          : "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">End Time</td>
                      <td>
                        {formData?.end_time !== "N/A"
                          ? formatDateTime(formData.end_time)
                          : "N/A"}
                      </td>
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
                      <td className="fw-bold text-muted">Tenant ID</td>
                      <td>{formData?.tenant_id}</td>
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

export default ViewSeatSlot;
