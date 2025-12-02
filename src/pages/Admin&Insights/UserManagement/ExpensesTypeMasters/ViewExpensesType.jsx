import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import useFetchById from "../../../../utils/useFetchById";
import formatDateTime from "../../../../utils/formatDateTime";
import Loader from "../../../../components/common/CustomLoader/Loader";

const ViewExpenseType = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "expense_type_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const { data, loading } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const expenseType = data[0];

      setFormData({
        expense_type_name: expenseType?.expense_type_name || "N/A",
        is_active: expenseType?.is_active ? "Active" : "Inactive",
        tenant_id: expenseType?.tenant_id || "N/A",
        created_at: expenseType?.createdAt || "N/A",
        updated_at: expenseType?.updatedAt || "N/A",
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
            onClick={() => navigate("/expense-type-masters")}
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
                      <td className="fw-bold text-muted">Expense Type Name</td>
                      <td>{formData?.expense_type_name}</td>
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

export default ViewExpenseType;
