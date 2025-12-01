import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../../utils/useFetchById";

const ViewCity = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState([]);

  const payload = {
    modelName: "city_masters",
    schema: "public",
    whereCondition: { id: parseInt(id) },
    relations: [
      {
        module: "state_masters",
        moduleAs: "state",
      },
      {
        module: "country_masters",
        moduleAs: "country",
      },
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
        is_active: city?.is_active || "NA",
      });
    }
  }, [cityData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="card p-4">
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
                <th className="fw-bold text-muted">Status</th>
                <td className="text-muted">{formData?.is_active}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ViewCity;
