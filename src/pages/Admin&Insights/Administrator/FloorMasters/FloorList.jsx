import React, { useCallback, useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { Edit, Eye } from "react-feather";

const FloorList = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    floor_name: "",
    capacity: "",
    "tenant.tenant_name": "",
    "branch.branch_name": "",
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
    modelName: "floor_masters",
    schema: schema,
    search: {
      searchKeyword: searchKeyword,
      field_name: [
        "floor_name",
        "capacity",
        "tenant.tenant_name",
        "branch.branch_name",
        "is_active"
      ],
    },
    pagination: {
      page: page,
      pageSize: pageSize,
    },
    include: [
      {
        model: "tenants",
        as: "tenants"
      },
      {
        model: "branch_masters",
        as: "branch_masters"
      },
    ]
  };

  const {
    data: floorData,
    count,
    loading,
    error,
  } = useFetchList("/getRecords", payload);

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
                navigate(`/floor-masters/view-floor/${row?.id}`);
              }}>
              <Eye size={18} color="#3385ff" />
            </button>

            <button
              title="Edit"
              type="button"
              className="btn btn-sm p-0 fw-bold text-muted"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/floor-masters/update-floor/${row?.id}`);
              }}>
              <Edit size={18} color="#32CD32" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "floor_name",
      label: "Floor Name",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">{row.floor_name}</span>
          <br />
        </div>
      ),
    },
    {
      key: "capacity",
      label: "Capacity",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">{row.capacity}</span>
          <br />
        </div>
      ),
    },
    {
      key: "branch.branch_name",
      label: "Branch",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">{row?.branch_masters?.branch_name}</span>
          <br />
        </div>
      ),
    },
    {
      key: "is_active",
      label: "Status",
      render: (row) => (row.is_active ? "Active" : "Inactive"),
    },
  ];

  const filterableColumns = [
    "floor_name",
    "capacity",
    "tenant.tenant_name",
    "branch.branch_name",
    "is_active"
  ];

  return (
    <>
      <CustomBreadcrumb>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/floor-masters/create-floor")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New Floor
        </button>
      </CustomBreadcrumb>
      <div className="maincontainerwrapper">
        <div className="card py-3 px-3">
          <CustomTable
            columns={columns}
            showFilters={true}
            data={floorData}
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

export default FloorList;