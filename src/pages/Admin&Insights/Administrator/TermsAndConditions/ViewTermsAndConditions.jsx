import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../../utils/useFetchById";
import formatDateTime from "../../../../utils/formatDateTime.js"
import Loader from "../../../../components/common/CustomLoader/Loader";

const ViewTermsAndConditions = () => {
  const { id } = useParams(); // Get ID from URL params
  const navigate = useNavigate();
  const [termsAndCondition, setTermsAndConditionData] = useState([]);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "term_and_condition_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) }
  };

  const {
    data: termsAndConditionData,
    loading,
    error,
  } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (
      termsAndConditionData &&
      Array.isArray(termsAndConditionData) &&
      termsAndConditionData.length > 0
    ) {
      const termsAndCondition = termsAndConditionData[0];
      setTermsAndConditionData({
        term_and_condition: termsAndCondition.term_and_condition || "NA",
        // branch: termsAndCondition?.branch?.branch_name || "NA",
        is_active: termsAndCondition.is_active || "NA",
        created_at: termsAndCondition.createdAt || "NA",
        updated_at: termsAndCondition.updatedAt || "NA",
      });
    }
  }, [termsAndConditionData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="mb-3 d-flex justify-content-end">
          <button
            type="button"
            onClick={() => navigate("/terms-and-conditions-masters")}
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
                  {/* <tr>
                    <th className="fw-bold text-muted">branch</th>
                    <td className="text-muted">
                      {termsAndCondition?.branch || "NA"}
                    </td>
                  </tr> */}
                  <tr>
                    <th className="fw-bold text-muted w-25">
                      Term and Condition
                    </th>
                    <td className="text-muted">
                      {termsAndCondition?.term_and_condition ? (
                        <div
                          dangerouslySetInnerHTML={{
                            __html: termsAndCondition.term_and_condition,
                          }}
                        />
                      ) : (
                        "NA"
                      )}
                    </td>
                  </tr>

                  <tr>
                    <th className="fw-bold text-muted">Status</th>
                    <td className="text-muted">
                      {termsAndCondition?.is_active || "NA"}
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
                      {formatDateTime(termsAndCondition?.created_at)}
                    </td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted">Updated At</th>
                    <td className="text-muted">
                      {formatDateTime(termsAndCondition?.updated_at)}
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

export default ViewTermsAndConditions;

