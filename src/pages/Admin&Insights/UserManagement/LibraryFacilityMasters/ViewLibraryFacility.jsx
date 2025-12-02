import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb.jsx";
import { useNavigate, useParams } from "react-router-dom";
import useFetchById from "../../../../utils/useFetchById.js";
import formatDateTime from "../../../../utils/formatDateTime.js";
import Loader from "../../../../components/common/CustomLoader/Loader.jsx";

const ViewLibraryFacility = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "library_facility_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const { data, loading } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const facility = data[0];

      setFormData({
        facility_name: facility?.facility_name || "N/A",
        icon: facility?.icon || "",
        is_premium: facility?.is_premium ? "Yes" : "No",
        is_active: facility?.is_active ? "Active" : "Inactive",
        tenant_id: facility?.tenant_id || "N/A",
        created_at: facility?.createdAt || "N/A",
        updated_at: facility?.updatedAt || "N/A",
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
            onClick={() => navigate("/library-facility-masters")}
            className="btn btn-secondary"
            style={{ width: "100px", fontSize: "13px" }}
          >
            Back
          </button>
        </div>

        <div className="card py-3 px-3">
          <div className="row">

            {/* LEFT COLUMN */}
            <div className="col-md-6">
              <div className="table-responsive">
                <table className="table table-bordered">
                  {loading && <Loader color="blue" size={70} blur={true} />}
                  <tbody>
                    <tr>
                      <td className="fw-bold text-muted">Facility Name</td>
                      <td>{formData?.facility_name}</td>
                    </tr>

                    <tr>
                      <td className="fw-bold text-muted">Premium Facility</td>
                      <td>{formData?.is_premium}</td>
                    </tr>

                    <tr>
                      <td className="fw-bold text-muted">Status</td>
                      <td>{formData?.is_active}</td>
                    </tr>

                    <tr>
                      <th className="fw-bold text-muted">Created At</th>
                      <td>{formatDateTime(formData?.created_at)}</td>
                    </tr>

                    <tr>
                      <th className="fw-bold text-muted">Updated At</th>
                      <td>{formatDateTime(formData?.updated_at)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="col-md-6">
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td className="fw-bold text-muted">Tenant ID</td>
                      <td>{formData?.tenant_id}</td>
                    </tr>

                    <tr>
                      <td className="fw-bold text-muted">Icon</td>
                      <td>
                        {formData?.icon ? (
                          <img
                            src={formData.icon}
                            alt="facility-icon"
                            width={40}
                            height={40}
                            style={{ borderRadius: "6px", objectFit: "contain" }}
                          />
                        ) : (
                          "No Icon"
                        )}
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
};

export default ViewLibraryFacility;
