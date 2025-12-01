import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../../utils/useFetchById";
import formatDateTime from "../../../../utils/formatDateTime.js"
import Loader from "../../../../components/common/CustomLoader/Loader";

const ViewCity = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "city_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
    include: [
      {
        model: "state_masters",
        as: "state",
        where: {
          is_active: "Active",
        },
      },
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
    data: cityData,
    loading,
    error,
  } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (cityData && Array.isArray(cityData) && cityData?.length > 0) {
      const city = cityData[0];
      setFormData({
        country_name: city?.country?.country_name || "NA",
        state_name: city?.state?.state_name || "NA",
        city_name: city?.city_name || "NA",
        pin_code: city?.pin_code || "NA",
        is_active: city?.is_active || "NA",
        created_at: city.createdAt || "NA",
        updated_at: city.updatedAt || "NA",
      });
    }
  }, [cityData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="mb-3 d-flex justify-content-end">
          <button
            type="button"
            onClick={() => navigate("/city-masters")}
            className="btn btn-secondary"
            style={{ width: "100px", fontSize: "13px" }}>
            {"Back"}
          </button>
        </div>
        <div className="card p-4">
          <div className="row">
            <div className="col-md-6">
              {loading && <Loader color="blue" size={60} blur={true} />}
              <table className="table table-bordered">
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
                    <th className="fw-bold text-muted w-25">City</th>
                    <td className="text-muted">{formData?.city_name}</td>
                  </tr>
                    <tr>
                    <th className="fw-bold text-muted w-25">Pincode</th>
                    <td className="text-muted">{formData?.pin_code}</td>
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
                  <tr>
                    <th className="fw-bold text-muted">Status</th>
                    <td className="text-muted">{formData?.is_active}</td>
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

export default ViewCity;
