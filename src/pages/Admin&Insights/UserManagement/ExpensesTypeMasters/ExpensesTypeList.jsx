import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { Eye, Edit } from "react-feather";
import { useEffect, useState, useCallback } from "react";

const ExpenseTypeList = () => {
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    expense_type_name: "",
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
    modelName: "expense_type_masters",
    schema: schema,
    search: {
      searchKeyword: searchKeyword,
      field_name: ["expense_type_name"],
    },
    pagination: {
      page: page,
      pageSize: pageSize,
    },
  };

  const { data, count, loading } = useFetchList("/getRecords", payload);

  /** Handle page size change */
  const handlePageSizeChangeWrapper = useCallback(
    (newSize) => {
      if (newSize !== pageSize) {
        handlePageSizeChange(newSize, count);
        setPage(1);
      }
    },
    [handlePageSizeChange, pageSize, count, setPage]
  );

  /** Reset when filters change */
  useEffect(() => {
    setPage(1);
  }, [filters]);

  /** Table Columns */
  const columns = [
    {
      key: "index",
      label: "Sr.No",
      render: (row, rowIndex) => (page - 1) * pageSize + rowIndex + 1,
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
              navigate(`/expense-type-masters/view-expense-type/${row?.id}`)
            }
          >
            <Eye size={18} color="#3385ff" />
          </button>

          <button
            title="Edit"
            className="btn btn-sm p-0"
            onClick={() =>
              navigate(`/expense-type-masters/update-expense-type/${row?.id}`)
            }
          >
            <Edit size={18} color="#32CD32" />
          </button>
        </div>
      ),
    },
    {
      key: "expense_type_name",
      label: "Expense Type",
      render: (row) => row?.expense_type_name,
    },
    {
      key: "is_active",
      label: "Active",
      render: (row) => (row?.is_active ? "Active" : "Inactive"),
    },
  ];

  /** Filterable fields */
  const filterableColumns = ["expense_type_name", "is_active"];

  return (
    <>
      <CustomBreadcrumb>
        <button
          className="btn btn-primary"
          onClick={() =>
            navigate("/expense-type-masters/create-expense-type")
          }
          style={{ fontSize: "13px" }}
        >
          + Add Expense Type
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

export default ExpenseTypeList;
