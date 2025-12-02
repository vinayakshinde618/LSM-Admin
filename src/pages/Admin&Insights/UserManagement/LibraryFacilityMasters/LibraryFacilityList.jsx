import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { Eye, Edit } from "react-feather";
import { useEffect, useState, useCallback } from "react";

const LibraryFacilityList = () => {
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    facility_name: "",
    is_premium: "",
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
    modelName: "library_facility_masters",
    schema: schema,
    search: {
      searchKeyword: searchKeyword,
      field_name: ["facility_name"],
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
              navigate(`/library-facility-masters/view-library-facility/${row?.id}`)
            }
          >
            <Eye size={18} color="#3385ff" />
          </button>

          <button
            title="Edit"
            className="btn btn-sm p-0"
            onClick={() =>
              navigate(`/library-facility-masters/update-library-facility/${row?.id}`)
            }
          >
            <Edit size={18} color="#32CD32" />
          </button>
        </div>
      ),
    },
    {
      key: "facility_name",
      label: "Facility Name",
      render: (row) => row?.facility_name,
    },
    {
      key: "is_premium",
      label: "Premium",
      render: (row) => (row?.is_premium ? "Yes" : "No"),
    },
    {
      key: "is_active",
      label: "Active",
      render: (row) => (row?.is_active ? "Active" : "Inactive"),
    },
  ];

  /** Filterable fields */
  const filterableColumns = ["facility_name", "is_premium", "is_active"];

  return (
    <>
      <CustomBreadcrumb>
        <button
          className="btn btn-primary"
          onClick={() =>
            navigate("/library-facility-masters/create-library-facility")
          }
          style={{ fontSize: "13px" }}
        >
          + Add Facility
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

export default LibraryFacilityList;
