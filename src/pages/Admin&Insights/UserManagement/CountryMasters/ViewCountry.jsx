import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../../utils/useFetchById";

const ViewCountry = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState([]);
  
  const payload = {
    modelName: "country_masters",
    schema: "public",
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

  const {data:countryData, loading, error} = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (countryData && Array.isArray(countryData) && countryData?.length > 0) {
      const country = countryData[0];
      setFormData({
        country_name: country?.country_name || "NA",
        is_active: country?.is_active || "NA",
      });
    }
  }, [countryData]);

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

export default ViewCountry;
