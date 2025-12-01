import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../../utils/useFetchById";
import formatDateTime from "../../../../utils/formatDateTime.js"
import Loader from "../../../../components/common/CustomLoader/Loader";
import formatDate from "../../../../utils/DayFirstFormat";
const ViewTax = () => {
  const { id } = useParams(); // Get ID from URL params
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "tax_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const {
    data: taxData,
    loading,
    error,
  } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (taxData && Array.isArray(taxData) && taxData.length > 0) {
      const branch = taxData[0]; // Extract the first object from the array
      setFormData({
        tax_name: branch.tax_name || "NA",
        tax_percentage: branch.tax_percentage || "NA",
        is_active: branch.is_active || "NA",
        value: branch.value || "",
        // multiplier: branch.multiplier || "",
        effective_date: branch.effective_date,
        created_at: branch.createdAt || "NA",
        updated_at: branch.updatedAt || "NA",
      });
    }
  }, [taxData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="mb-3 d-flex justify-content-end">
          <button
            type="button"
            onClick={() => navigate("/tax-masters")}
            className="btn btn-secondary"
            style={{ width: "100px", fontSize: "13px" }}>
            {"Cancel"}
          </button>
        </div>
        <div className="card p-4">
          <div className="row">
            <div className="col-md-6">
              <table className="table table-bordered">
                {loading && <Loader color="blue" size={60} blur={true} />}
                <tbody>
                  <tr>
                    <th className="fw-bold text-muted">Tax Name</th>
                    <td className="text-muted">
                      {formData?.tax_name || "NA"}
                    </td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted">Value</th>
                    <td className="text-muted">
                      {formData?.value || "NA"}
                    </td>
                  </tr>
                  {/* <tr>
                    <th className="fw-bold text-muted">Multiplier</th>
                    <td className="text-muted">
                      {formData?.multiplier || "NA"}
                    </td>
                  </tr> */}
                  <tr>
                    <th className="fw-bold text-muted">Status</th>
                    <td className="text-muted">
                      {formData?.is_active || "NA"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="col-md-6">
              <table className="table table-bordered">
                <tbody>
                  <tr>
                    <th className="fw-bold text-muted">Tax Percentage</th>
                    <td className="text-muted">
                      {formData?.tax_percentage}
                    </td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted">Effective Date</th>
                    <td className="text-muted">
                      {formatDate(formData?.effective_date)}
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
        </div>
      </div>
    </>
  );
};

export default ViewTax;
