import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb.jsx";
import { useNavigate, useParams } from "react-router-dom";
import useFetchById from "../../../../utils/useFetchById.js";
import formatDateTime from "../../../../utils/formatDateTime.js";
import Loader from "../../../../components/common/CustomLoader/Loader.jsx";

const ViewPaymentPlan = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "payment_plans",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const { data, loading } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const plan = data[0];
      setFormData({
        plan_name: plan?.plan_name || "N/A",
        duration_days: plan?.duration_days || "N/A",
        slot_applicable: plan?.slot_applicable || "N/A",
        amount: plan?.amount || "N/A",
        is_refundable: plan?.is_refundable ? "Yes" : "No",
        is_active: plan?.is_active ? "Active" : "Inactive",
        tenant_id: plan?.tenant_id || "N/A",
        created_at: plan?.createdAt || "N/A",
        updated_at: plan?.updatedAt || "N/A",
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
            onClick={() => navigate("/payment-plan-masters")}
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
                      <td className="fw-bold text-muted">Plan Name</td>
                      <td>{formData?.plan_name}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Duration (Days)</td>
                      <td>{formData?.duration_days}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Slot Applicable</td>
                      <td>{formData?.slot_applicable}</td>
                    </tr>
                    <tr>
                      <td className="fw-bold text-muted">Amount</td>
                      <td>{formData?.amount}</td>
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
                      <td className="fw-bold text-muted">Refundable?</td>
                      <td>{formData?.is_refundable}</td>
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

export default ViewPaymentPlan;
