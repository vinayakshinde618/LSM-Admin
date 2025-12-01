import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../../utils/useFetchById";
import formatDateTime from "../../../../utils/formatDateTime.js"
import Loader from "../../../../components/common/CustomLoader/Loader";

const ViewCountry = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "country_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
    relations: [
      {
        module: "user_masters",
        moduleAs: "createdBy",
      },
      {
        module: "user_masters",
        moduleAs: "updatedBy",
      },
    ],
  };

  const {
    data: countryData,
    loading,
    error,
  } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (countryData && Array.isArray(countryData) && countryData?.length > 0) {
      const country = countryData[0];
      setFormData({
        country_name: country?.country_name || "NA",
        is_active: country?.is_active || "NA",
        created_at: country.createdAt || "NA",
        updated_at: country.updatedAt || "NA",
      });
    }
  }, [countryData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="mb-3 d-flex justify-content-end">
          <button
            type="button"
            onClick={() => navigate("/country-masters")}
            className="btn btn-secondary"
            style={{ width: "100px", fontSize: "13px" }}>
            {"Back"}
          </button>
        </div>
        <div className="card p-4">
          <div className="row">
            <div className="col-md-6">
              <table className="table table-bordered">
                <tbody>
                  <tr>
                    <th className="fw-bold text-muted w-25">Country</th>
                    <td className="text-muted">{formData?.country_name}</td>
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
                {loading && <Loader color="blue" size={60} blur={true} />}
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

export default ViewCountry;
