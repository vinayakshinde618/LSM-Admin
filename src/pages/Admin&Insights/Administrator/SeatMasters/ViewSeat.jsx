import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb.jsx";
import useFetchById from "../../../../utils/useFetchById.js";
import Loader from "../../../../components/common/CustomLoader/Loader.jsx";
import formatDateTime from "../../../../utils/formatDateTime.js";

const ViewSeat = () => {
  const { id } = useParams(); // Get ID from URL params
  const navigate = useNavigate();
  const [floorData, setFloorData] = useState({});
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "seat_masters",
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
      }
    ],
  };

  const {
    data: floorResponse,
    loading,
    error,
  } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (floorResponse && Array.isArray(floorResponse) && floorResponse.length > 0) {
      const floor = floorResponse[0]; // Extract the first object from the array
      
      setFloorData({
        branch_name: floor.branch_masters?.branch_name || "NA",
        floor_name: floor.floor_masters?.floor_name || "NA",
        seat_number: floor.seat_number || "NA",
        seat_type: floor.seat_type || "NA",
        is_active: floor.is_active ? 'Active': 'Inactive' || "NA",
        created_at: floor.createdAt || "NA",
        updated_at: floor.updatedAt || "NA",
      });
    }
  }, [floorResponse]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="mb-3 d-flex justify-content-end">
          <button
            type="button"
            onClick={() => navigate("/floor-masters")}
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
                    <th className="fw-bold text-muted w-25">Branch</th>
                    <td className="text-muted">{floorData?.branch_name || "NA"}</td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted w-25">Floor Name</th>
                    <td className="text-muted">
                      {floorData?.floor_name || "NA"}
                    </td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted w-25">Seat Number</th>
                    <td className="text-muted">{floorData?.seat_number || "NA"}</td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted w-25">Seat Type</th>
                    <td className="text-muted">{floorData?.seat_type || "NA"}</td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted">Status</th>
                    <td className="text-muted">
                      {floorData?.is_active || "NA"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="col-md-6">
              <table className="table table-bordered">
                <tbody>
                  <tr>
                    <th className="fw-bold text-muted w-25">Created At</th>
                    <td className="text-muted">
                      {formatDateTime(floorData?.created_at)}
                    </td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted">Updated At</th>
                    <td className="text-muted">
                      {formatDateTime(floorData?.updated_at)}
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

export default ViewSeat;