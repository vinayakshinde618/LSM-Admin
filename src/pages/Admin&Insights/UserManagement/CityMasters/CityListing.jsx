import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";

const CityMastersList = () => {
  const navigate = useNavigate();

  const payload = {
    modelName: "city_masters",
    schema: "public",
    relations: [
      {
        module: "state_masters",
        moduleAs: "state",
      },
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
      field_name: [
        "city_name",
        "state.state_name",
        "country.country_name",
        "is_active",
        "createdBy.first_name",
        "updatedBy.first_name",
      ],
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
      key: "state",
      label: "State",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">{row?.state?.state_name}</span>
        </div>
      ),
    },

    {
      key: "city",
      label: "City",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">{row?.city_name}</span>
          <br />
          <div className="action-links fw-bold">
            <a
              href="#view"
              className="view-link text-muted"
              onClick={(e) => {
                e.preventDefault(); // Prevent default anchor behavior
                navigate(`/city-masters/view-city/${row?.id}`); // Navigate with ID
              }}>
              View
            </a>
            {"   "}|{"   "}
            <a
              href="#edit"
              className="edit-link text-muted"
              onClick={(e) => {
                e.preventDefault(); // Prevent default anchor behavior
                navigate(`/city-masters/update-city/${row.id}`); // Navigate with ID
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
  const filterableColumns = [
    "country",
    "state",
    "city",
    "is_active",
  ];
  return (
    <>
      <CustomBreadcrumb>
        <button
          class="btn btn-primary"
          onClick={() => navigate("/city-masters/create-city")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New City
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

export default CityMastersList;
