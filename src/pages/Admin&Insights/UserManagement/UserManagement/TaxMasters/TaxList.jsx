import React, { useCallback, useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { Edit, Eye } from "react-feather";

const TaxList = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    tax_name: "",
    tax_percentage: "",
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
    modelName: "tax_masters",
    schema: schema,
    search: {
      searchKeyword: searchKeyword,
      field_name: [
        "tax_name",
        "tax_percentage",
        "is_active",
      ],
    },
    pagination: {
      page: page,
      pageSize: pageSize,
    },
  };

  const {
    data: qachecklistData,
    count,
    loading,
    error,
  } = useFetchList("/getRecords", payload);

  const handlePageSizeChangeWrapper = useCallback(
    (newSize) => {
      if (newSize !== pageSize) {
        handlePageSizeChange(newSize, count);
        setPage(1); // Reset to first page when page size changes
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
                navigate(`/tax-masters/view-tax/${row?.id}`);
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
                navigate(
                  `/tax-masters/update-tax/${row?.id}`
                );
              }}>
              <Edit size={18} color="#32CD32" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "tax_name",
      label: "Tax Name",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">{row.tax_name}</span>
          <br />
        </div>
      ),
    },
    {
      key: "tax_percentage",
      label: "Tax Percentage",
      render: (row) => row?.tax_percentage || "NA",
    },
    {
      key: "is_active",
      label: "Status",
      render: (row) => (row.is_active === "Active" ? "Active" : "Inactive"),
    },
  ];
  const filterableColumns = [
    "tax_name",
    "tax_percentage",
    "is_active",
  ];
  return (
    <>
      <CustomBreadcrumb>
        <button
          class="btn btn-primary"
          onClick={() => navigate("/tax-masters/create-tax")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New Tax
        </button>
      </CustomBreadcrumb>
      <div className="maincontainerwrapper">
        <div className="card py-3 px-3">
          <CustomTable
            columns={columns}
            showFilters={true}
            data={qachecklistData}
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

export default TaxList;
