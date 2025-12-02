import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { Eye, Edit } from "react-feather";
import { useEffect, useState, useCallback } from "react";
import formatDateTime from "../../../../utils/formatDateTime";

const SeatSlotList = () => {
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    slot_name: "",
    slot_type: "",
    is_active: "",
  });

  const { page, pageSize, nextPage, previousPage, lastPage, firstPage, handlePageSizeChange, setPage } =
    usePagination();

  const searchKeyword = Object.values(filters).filter(Boolean).join(" ");
  const schema = localStorage.getItem("schema");

  const payload = {
    modelName: "seat_slot_masters",
    schema: schema,
    search: {
      searchKeyword: searchKeyword,
      field_name: ["slot_name", "slot_type"],
    },
    pagination: {
      page: page,
      pageSize: pageSize,
    },
  };

  const { data, count, loading } = useFetchList("/getRecords", payload);

  // Page Size Change Handling
  const handlePageSizeChangeWrapper = useCallback(
    (newSize) => {
      if (newSize !== pageSize) {
        handlePageSizeChange(newSize, count);
        setPage(1);
      }
    },
    [handlePageSizeChange, pageSize, count, setPage]
  );

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [filters]);

  // Table Columns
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
            onClick={() => navigate(`/seat-slot-masters/view-seat-slot/${row?.id}`)}
          >
            <Eye size={18} color="#3385ff" />
          </button>

          <button
            title="Edit"
            className="btn btn-sm p-0"
            onClick={() => navigate(`/seat-slot-masters/update-seat-slot/${row?.id}`)}
          >
            <Edit size={18} color="#32CD32" />
          </button>
        </div>
      ),
    },
    {
      key: "slot_name",
      label: "Slot Name",
      render: (row) => row?.slot_name,
    },
    {
      key: "slot_type",
      label: "Slot Type",
      render: (row) => row?.slot_type,
    },
    {
      key: "start_time",
      label: "Start Time",
      render: (row) => (row?.start_time ? formatDateTime(row.start_time) : "-"),
    },
    {
      key: "end_time",
      label: "End Time",
      render: (row) => (row?.end_time ? formatDateTime(row.end_time) : "-"),
    },
    {
      key: "is_active",
      label: "Active",
      render: (row) => (row?.is_active ? "Active" : "Inactive"),
    },
  ];

  // Filterable Columns
  const filterableColumns = ["slot_name", "slot_type", "is_active"];

  return (
    <>
      <CustomBreadcrumb>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/seat-slot-masters/create-seat-slot")}
          style={{ fontSize: "13px" }}
        >
          + Add Seat Slot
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

export default SeatSlotList;
