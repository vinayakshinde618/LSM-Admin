import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import { getRecords } from "../../../../services/api.service";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { useCallback, useEffect, useState } from "react";
import { Edit, Eye } from "react-feather";

const UsersList = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    name: "",
    email_id: "",
    "role_masters.role_name": "",
    "organization.organization_name": "",
    is_active: "",
  });
  const {
    page,
    pageSize,
    nextPage,
    previousPage,
    lastPage,
    firstPage,
    handlePageSizeChange,
    setPage,
  } = usePagination();
  const searchKeyword = Object.values(filters).filter(Boolean).join(" ");
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "user_masters",
    schema: schema,
    include: [
      {
        model: "role_masters",
        as: "role_masters",
        where: {
          is_active: true,
        },
      },
    ],
    search: {
      searchKeyword: searchKeyword,
      field_name: [
        "name",
        "email_id",
        "mobile_number",
        "username",
        "is_active",
        "role_masters.role_name",
      ],
    },
    pagination: {
      page: page,
      pageSize: pageSize,
    },
  };

  const { data, count, loading, error } = useFetchList("/getRecords", payload);
  const handlePageSizeChangeWrapper = useCallback(
    (newSize) => {
      if (newSize !== pageSize) {
        handlePageSizeChange(newSize, count);
        setPage(1);
      }
    },
    [handlePageSizeChange, pageSize, count, setPage]
  );

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const columns = [
    {
      key: "index",
      label: "Sr.No",
      render: (row, rowIndex) =>
        (page - 1) * pageSize + rowIndex + 1,
    },
    {
      key: "Action",
      label: "Action",
      render: (row) => (
        <div
          className="col-action-container fw-bold"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            alignItems: "flex-start",
          }}>
          {/* View | Edit Buttons */}
          <div className="d-flex align-items-center gap-2">
            <button
              title="View"
              type="button"
              className="btn btn-sm p-0 fw-bold text-muted"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/user-masters/view-user/${row?.id}`);
              }}>
              <Eye size={18} color="#3385ff" />
            </button>

            {/* <span className="text-muted">|</span> */}

            <button
              title="Edit"
              type="button"
              className="btn btn-sm p-0 fw-bold text-muted"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/user-masters/update-user/${row?.id}`);
              }}>
              <Edit size={18} color="#32CD32" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "name",
      label: "Name",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">{row?.name}</span>
          <br />
        </div>
      ),
    },
    {
      key: "role_masters.role_name",
      label: "Role",
      render: (row) => row?.role_masters?.role_name,
    },
    {
      key: "email_id",
      label: "Email",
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
      render: (row) => row?.is_active == true ? 'Active' : 'Inactive',
    },
  ];
  const filterableColumns = [
    "name",
    "role_masters.role_name",
    "organization.organization_name",
    "email_id",
    "mobile_number",
    "is_active",
  ];
  return (
    <>
      <CustomBreadcrumb>
        <button
          class="btn btn-primary"
          onClick={() => navigate("/user-masters/create-user")}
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
            pageIndexProp={page}
            showPagination={true}
            onPageSizeChange={handlePageSizeChangeWrapper}
            currentPage={page}
            nextToPage={nextPage}
            lastToPage={() => lastPage(count)}
            previousToPage={previousPage}
            previousFirstToPage={firstPage}
            totalCount={count}
            customPageSize={pageSize}
            onPageChange={setPage}
            filters={filters}
            setFilters={setFilters}
            loading={loading}
          />
        </div>
      </div>
    </>
  );
};

export default UsersList;
