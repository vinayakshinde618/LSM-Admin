import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import { getRecords } from "../../../../services/api.service";
import useFetchList from "../../../../utils/useFetchList";

const UsersList = () => {
  const navigate = useNavigate();

  const payload = {
    modelName: "user_masters",
    schema: "public",
    relations: [
      {
        module: "organization_masters",
        moduleAs: "organization",
      },
      {
        module: "role_masters",
        moduleAs: "role",
      },
      {
        module: "branch_masters",
        moduleAs: "branch",
      },
    ],
    search: {
      searchKeyword: "",
      field_name: [
        "first_name",
        "last_name",
        "email_id",
        "mobile_number",
        "username",
        "is_active",
        "role.role_name",
        "branch.branch_name",
      ],
    },
    pagination: {
      page: 1,
      pageSize: 10000,
    },
  };

  const { data, loading, error } = useFetchList("/listUser", payload);

  const columns = [
    {
      key: "first_name",
      label: "First Name",
      render: (row) => (
        <div className="row-action-container">
          <span className="fw-bold text-muted">{row?.first_name}</span>
          <br />
          <div className="action-links fw-bold">
            <a
              href="#view"
              className="view-link text-muted"
              onClick={(e) => {
                e.preventDefault(); // Prevent default anchor behavior
                navigate(`/users-masters/view-user/${row.id}`); // Navigate with ID
              }}>
              View
            </a>
            {"   "}|{"   "}
            <a
              href="#edit"
              className="edit-link text-muted"
              onClick={(e) => {
                e.preventDefault(); // Prevent default anchor behavior
                navigate(`/users-masters/update-user/${row.id}`); // Navigate with ID
              }}>
              Edit
            </a>
          </div>
        </div>
      ),
    },
    {
      key: "last_name",
      label: "Last Name",
      render: (row) => row?.last_name,
    },
    {
      key: "role",
      label: "Role",
      render: (row) => row?.role?.role_name,
    },
    {
      key: "branch",
      label: "Branch",
      render: (row) => row?.branch?.branch_name,
    },
    {
      key: "organization",
      label: "Organization",
      render: (row) => row?.organization?.organization_name,
    },
    {
      key: "email_id",
      label: "E-Mail",
      render: (row) => row?.email_id,
    },
    {
      key: "mobile_number",
      label: "Mobile Number",
      render: (row) => row?.mobile_number,
    },
    {
      key: "is_active",
      label: "status",
      render: (row) => row?.is_active,
    },
  ];
  const filterableColumns = [
    "first_name",
    "last_name",
    "role",
    "branch",
    "organization",
    "email_id",
    "mobile_number",
    "is_active",
  ];
  return (
    <>
      <CustomBreadcrumb>
        <button
          class="btn btn-primary"
          onClick={() => navigate("/users-masters/create-user")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New User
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

export default UsersList;
