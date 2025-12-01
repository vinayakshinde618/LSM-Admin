import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CustomBreadcrumb from "../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../utils/useFetchById";
import { Trash2 } from "react-feather";

const ViewWorkOrder = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState([]);

  const payload = {
    modelName: "work_orders",
    schema: "public",
    whereCondition: { id: parseInt(id) },
    relations: [
      {
        module: "work_order_items",
        moduleAs: "workOrderItems",
        subModule: "item_masters",
        subModuleAs: "itemMaster",
      },
      {
        module: "organization_masters",
        moduleAs: "organization",
      },
      {
        module: "branch_masters",
        moduleAs: "branch",
      },
      {
        module: "client_masters",
        moduleAs: "client",
      },
      {
        module: "user_masters",
        moduleAs: "createdBy",
      },
      {
        module: "user_masters",
        moduleAs: "updatedBy",
      },
      {
        module: "user_masters",
        moduleAs: "dispatchedBy",
      },
    ],
  };

  const {
    data: OrderData,
    loading,
    error,
  } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (OrderData && Array.isArray(OrderData) && OrderData?.length > 0) {
      const order = OrderData[0];
      setFormData({
        client_name: order?.client?.client_name || "NA",
        branch_name: order?.branch_name || "NA",
        order_no: order?.order_no || "NA",
        order_date: order?.order_date || "NA",
        delivery_date: order?.delivery_date || "NA",
        address: order?.address || "NA",
        is_active: order?.is_active || "NA",
        work_order_items: [
          {
            item_category: "",
            item_name: "",
            drawing_no: "",
            material: "",
            size: "",
            description: "",
            quantity: "",
            unit_price: "",
            total_price: "0",
          },
        ],
      });
    }
  }, [OrderData]);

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
                <th className="fw-bold text-muted">Status</th>
                <td className="text-muted">{formData?.is_active}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="mb-0">Item Details</h4>
          </div>

          <div
            className="table"
            style={{
              overflowX: "auto",
              overflowY: "auto",
              maxHeight: "500px",
              width: "100%",
              scrollBehavior: "smooth",
              scrollbarWidth: "thin",
              msOverflowStyle: "none",
              zIndex: 0,
            }}>
            <table
              className="table table-bordered table-hover"
              style={
                {
                  // tableLayout: "fixed",
                  // width: "100%",
                  // borderCollapse:"separate",
                  // borderSpacing:"10px"
                }
              }>
              <thead>
                <tr>
                  <th
                    className="backgroundColor text-nowrap"
                    style={{
                      width: "100px",
                    }}>
                    Sr. No
                  </th>
                  <th className="backgroundColor text-nowrap">Item Category</th>
                  <th className="backgroundColor text-nowrap">Item</th>
                  <th className="backgroundColor text-nowrap">Drawing No</th>
                  <th className="backgroundColor text-nowrap">MAT</th>
                  <th className="backgroundColor text-nowrap">Size</th>
                  <th className="backgroundColor text-nowrap">Description</th>
                  <th className="backgroundColor text-nowrap">Quantity</th>
                  <th className="backgroundColor text-nowrap">Unit Rate</th>
                  <th className="backgroundColor text-nowrap">Total Amount</th>
                  <th className="backgroundColor text-nowrap">Action</th>
                </tr>
              </thead>
              <tbody>
                {formData &&
                  formData?.work_order_items?.map((item, index) => (
                    <tr key={index}>
                      <td className="bgColor">{index + 1}</td>

                      <td className="bgColor">{item?.item_category}</td>
                      <td className="bgColor">{item?.item_name}</td>
                      <td className="bgColor">{item?.drawing_no}</td>
                      <td className="bgColor">{item?.material}</td>

                      <td className="bgColor">{item?.size}</td>
                      <td className="bgColor">{item?.description}</td>
                      <td className="bgColor">{item?.quantity}</td>
                      <td className="bgColor">={item?.unit_price}</td>
                      <td className="bgColor">{item?.total_price}</td>
                      <td className="bgColor">
                        <button
                          type="button"
                          className="btn btn-primary text-nowrap"
                          style={{ width: "60px", fontSize: "13px" }}
                          // onClick={handleAddRow}
                        >
                          ADD
                        </button>

                        {/* <Trash2
                          className="custom-icon text-danger"
                          // onClick={() => handleDeleteRow(index)}
                          style={{ cursor: "pointer" }}
                        /> */}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewWorkOrder;
