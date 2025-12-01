import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";

const CountryMastersList = () => {
  const navigate = useNavigate();

  const payload = {
    modelName: "country_masters",
    schema: "public",
    relations: [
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
      field_name: ["country_name", "is_active"],
    },
    pagination: {
      page: 1,
      pageSize: 10000,
    },
  };
  const { data, loading, error } = useFetchList("/getRecords", payload);

  const columns = [
    {
      key: "country_name",
      label: "Country",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">{row?.country_name}</span>
          <br />
          <div className="action-links fw-bold">
            <a
              href="#view"
              className="view-link text-muted"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/country-masters/view-country/${row.id}`); // Navigate with ID
              }}>
              View
            </a>
            {"   "}|{"   "}
            <a
              href="#edit"
              className="edit-link text-muted"
              onClick={(e) => {
                e.preventDefault(); // Prevent default anchor behavior
                navigate(`/country-masters/update-country/${row.id}`); // Navigate with ID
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
  const filterableColumns = ["country_name", "is_active"];
  return (
    <>
      <CustomBreadcrumb>
        <button
          class="btn btn-primary"
          onClick={() => navigate("/country-masters/create-country")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New Country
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

export default CountryMastersList;
