import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { Eye, Edit } from "react-feather";
import { useEffect, useState, useCallback } from "react";

const StudentList = () => {
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    full_name: "",
    mobile_number: "",
    email_id: "",
    "branch_masters.branch_name": "",
    "floor_masters.floor_name": "",
    status: "",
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
    modelName: "student_masters",
    schema: schema,
    include: [
      {
        model: "branch_masters",
        as: "branch_masters",
      },
      {
        model: "floor_masters",
        as: "floor_masters",
      },
    ],
    search: {
      searchKeyword: searchKeyword,
      field_name: [
        "full_name",
        "mobile_number",
        "email_id",
        "student_code",
        "gender",
        "status",
        "branch_masters.branch_name",
        "floor_masters.floor_name",
      ],
    },
    pagination: {
      page: page,
      pageSize: pageSize,
    },
  };

  const { data, count, loading } = useFetchList("/getRecords", payload);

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
        <div className="d-flex gap-2">
          <button
            title="View"
            className="btn btn-sm p-0"
            onClick={() =>
              navigate(`/student-masters/view-student/${row?.id}`)
            }
          >
            <Eye size={18} color="#3385ff" />
          </button>

          <button
            title="Edit"
            className="btn btn-sm p-0"
            onClick={() =>
              navigate(`/student-masters/update-student/${row?.id}`)
            }
          >
            <Edit size={18} color="#32CD32" />
          </button>
        </div>
      ),
    },
    {
      key: "student_code",
      label: "Student Code",
      render: (row) => row?.student_code,
    },
    {
      key: "full_name",
      label: "Full Name",
      render: (row) => row?.full_name,
    },
    {
      key: "branch_masters.branch_name",
      label: "Branch",
      render: (row) => row?.branch_masters?.branch_name || "-",
    },
    {
      key: "floor_masters.floor_name",
      label: "Floor",
      render: (row) => row?.floor_masters?.floor_name || "-",
    },
    {
      key: "mobile_number",
      label: "Mobile",
      render: (row) => row?.mobile_number,
    },
    {
      key: "email_id",
      label: "Email",
      render: (row) => row?.email_id,
    },
    {
      key: "status",
      label: "Status",
      render: (row) => {
        if (row?.status === 1) return "Active";
        if (row?.status === 2) return "Expired";
        if (row?.status === 3) return "Blocked";
        return "-";
      },
    },
    {
      key: "is_active",
      label: "Record Active",
      render: (row) => (row?.is_active ? "Yes" : "No"),
    },
  ];

  const filterableColumns = [
    "full_name",
    "mobile_number",
    "email_id",
    "branch_masters.branch_name",
    "floor_masters.floor_name",
    "status",
    "is_active",
  ];

  return (
    <>
      <CustomBreadcrumb>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/student-masters/create-student")}
          style={{ fontSize: "13px" }}
        >
          + Add New Student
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

export default StudentList;
