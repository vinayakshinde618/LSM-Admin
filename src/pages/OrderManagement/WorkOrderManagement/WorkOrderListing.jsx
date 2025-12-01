import { useNavigate } from "react-router-dom";
import CustomBreadcrumb from "../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../components/common/CustomTable/CustomTable";
import useFetchList from "../../../utils/useFetchList";
import moment from "moment";

const WorkOrderListing = () => {
  const navigate = useNavigate();

  const payload = {
    modelName: "work_orders",
    schema: "public",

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
    search: {
      searchKeyword: "",
      field_name: [
        "order_number",
        "status",
        "is_active",
        "organization.organization_name",
        "branch.branch_name",
        "client.client_name",
        "createdBy.first_name",
        "updatedBy.first_name",
        "dispatchedBy.first_name",
      ],
    },
    pagination: {
      page: 1,
      pageSize: 10,
    },
  };

  const { data, loading, error } = useFetchList("/getRecords", payload);

  const columns = [
    {
      key: "client",
      label: "Client",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">{row?.client?.client_name}</span>
        </div>
      ),
    },
    {
      key: "branch",
      label: "Branch",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">{row?.branch?.branch_name}</span>
        </div>
      ),
    },
    {
      key: "order_number",
      label: "Order Number",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">{row?.order_number}</span>
          <br />
          <div className="action-links fw-bold">
            <a
              href="#view"
              className="view-link text-muted"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/work-order/view-work-order/${row?.id}`);
              }}>
              View
            </a>
            {"   "}|{"   "}
            <a
              href="#edit"
              className="edit-link text-muted"
              onClick={(e) => {
                e.preventDefault(); // Prevent default anchor behavior
                navigate(`/work-order/update-work-order/${row?.id}`); // Navigate with ID
              }}>
              Edit
            </a>
          </div>
        </div>
      ),
    },

    {
      key: "organization",
      label: "Organization",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">
            {row?.organization?.organization_name}
          </span>
        </div>
      ),
    },
    {
      key: "order_date",
      label: "Order Date",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">
            {moment(row?.order_date).format("DD-MM-YYYY")}
          </span>
        </div>
      ),
    },
    {
      key: "delivery_date",
      label: "Delivery Date",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">
            {moment(row?.delivery_date).format("DD-MM-YYYY")}
          </span>
        </div>
      ),
    },
    {
      key: "address",
      label: "Address",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">{row?.address}</span>
        </div>
      ),
    },

    {
      key: "is_active",
      label: "Status",
      render: (row) => (row?.is_active === "Active" ? "Active" : "Inactive"),
    },
  ];
  const filterableColumns = ["country", "state_name", "is_active"];
  return (
    <>
      <CustomBreadcrumb>
        <button
          class="btn btn-primary"
          onClick={() => navigate("/work-order/create-work-order")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New Order
        </button>
      </CustomBreadcrumb>
      <div className="maincontainerwrapper">
        <div className="card py-3 px-3">
          <CustomTable
            columns={columns}
            showFilters={true}
            data={data}
            filterableColumns={filterableColumns}
            bordered={true}
          />
        </div>
      </div>
    </>
  );
};

export default WorkOrderListing;
