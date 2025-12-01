import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../../utils/useFetchById";

const ViewState = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState([]);

  const payload = {
    modelName: "state_masters",
    schema: "public",
    whereCondition: { id: parseInt(id) },
    relations: [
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

  const { data: stateData, loading, error } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (stateData && Array.isArray(stateData) && stateData?.length > 0) {
      const state = stateData[0];
      setFormData({
        country_name: state?.country?.country_name || "NA",
        state_name: state?.state_name || "NA",
        is_active: state?.is_active || "NA",
      });
    }
  }, [stateData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="card p-4">
          <table className="table table-bordered">
            <tbody>
              <tr>
                <th className="fw-bold text-muted w-25">Country</th>
                <td className="text-muted">
                  {formData?.country_name}
                </td>
              </tr>
              <tr>
                <th className="fw-bold text-muted w-25">State</th>
                <td className="text-muted">{formData?.state_name}</td>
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

export default ViewState;
