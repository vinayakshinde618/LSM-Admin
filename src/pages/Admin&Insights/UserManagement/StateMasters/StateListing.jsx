import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";

const StateMastersList = () => {
  const navigate = useNavigate();

  const payload = {
    modelName: "state_masters",
    schema: "public",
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
    search: {
      searchKeyword: "",
      field_name: ["state_name", "country.country_name", "is_active"],
    },
    pagination: {
      page: 1,
      pageSize: 10000,
    },
  };

  const { data, loading, error } = useFetchList("/getRecords", payload);

  const columns = [
    {
      key: "country",
      label: "Country",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">
            {row?.country?.country_name}
          </span>
        </div>
      ),
    },
    {
      key: "state_name",
      label: "State",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">{row?.state_name}</span>
          <br />
          <div className="action-links fw-bold">
            <a
              href="#view"
              className="view-link text-muted"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/state-masters/view-state/${row?.id}`);
              }}>
              View
            </a>
            {"   "}|{"   "}
            <a
              href="#edit"
              className="edit-link text-muted"
              onClick={(e) => {
                e.preventDefault(); // Prevent default anchor behavior
                navigate(`/state-masters/update-state/${row?.id}`); // Navigate with ID
              }}>
              Edit
            </a>
          </div>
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
          onClick={() => navigate("/state-masters/create-state")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New State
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

export default StateMastersList;
