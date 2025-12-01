import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../../utils/useFetchById";
import Loader from "../../../../components/common/CustomLoader/Loader";
import formatDateTime from "../../../../utils/formatDateTime.js"

const ViewMenuMaster = () => {
  const { id } = useParams(); // Get ID from URL params
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);
  const schema = localStorage.getItem("schema");

  const editPayload = {
    modelName: "menu_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const {
    data: menusData,
    loading,
    error,
  } = useFetchById("/getRecords", editPayload);

  useEffect(() => {
    if (
      menusData &&
      Array.isArray(menusData) &&
      menusData.length > 0
    ) {
      const menuData = menusData[0]; // Extract the first object from the array
      setFormData({
        menuName: menuData.menu_name || "",
        menuUrl: menuData.menu_url || "",
        isChild: menuData.is_child || false,
        parentMenu: menuData.parent_id || "",
        menuIcon: menuData.menu_icon || "",
        sequence: menuData.sequence || "",
        is_active: menuData.is_active ? "Active" : "Inactive" || false,
        isVisibleOnMobile: menuData.is_visible_on_mobile || false,
        created_at: menuData.createdAt || "NA",
        updated_at: menuData.updatedAt || "NA",
      });
    }
  }, [menusData]);

  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="mb-3 d-flex justify-content-end">
          <button
            type="button"
            onClick={() => navigate("/menu-masters")}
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
                    <th className="fw-bold text-muted w-25">Menu Name</th>
                    <td className="text-muted">{formData?.menuName || "NA"}</td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted w-25">Menu URL</th>
                    <td className="text-muted">{formData?.menuUrl || "NA"}</td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted w-25">Is Child</th>
                    <td className="text-muted">{formData?.isChild ? "Yes" : "No"}</td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted w-25">Sequence</th>
                    <td className="text-muted">{formData?.sequence || "NA"}</td>
                  </tr>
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
                    <th className="fw-bold text-muted">Menu Icon</th>
                    <td className="text-muted">{formData?.menuIcon || "NA"}</td>
                  </tr>
                  <tr>
                    <th className="fw-bold text-muted">Is Visible OnMobile</th>
                    <td className="text-muted">{formData?.isVisibleOnMobile ? "Yes" : "No"}</td>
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

export default ViewMenuMaster;
