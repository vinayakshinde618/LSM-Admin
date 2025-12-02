import React, { useCallback, useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { Edit, Eye } from "react-feather";


const TermsAndConditionsList = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    // "branch.branch_name": "",
    term_and_condition: "",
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
    modelName: "term_and_condition_masters",
    schema: schema,
    search: {
      searchKeyword: searchKeyword,
      field_name: [ "term_and_condition", "is_active"],
    },
    pagination: {
      page: page,
      pageSize: pageSize,
    }
  };
  const {
    data: termsAndConditionData,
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
                navigate(
                  `/terms-and-conditions-masters/view-terms-and-conditions/${row?.id}`
                );
              }}>
              <Eye size={18} color="#3385ff" />
            </button>

            <button
              title="Edit"
              type="button"
              className="btn btn-sm p-0 fw-bold text-muted"
              onClick={(e) => {
                e.preventDefault();
                navigate(
                  `/terms-and-conditions-masters/update-terms-and-conditions/${row?.id}`
                );
              }}>
              <Edit size={18} color="#32CD32" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "term_and_condition",
      label: "Term and Condition",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">
            <div
              dangerouslySetInnerHTML={{
                __html: row.term_and_condition,
              }}
            />
          </span>
          <br />
        </div>
      ),
    },

    {
      key: "is_active",
      label: "Status",
      render: (row) => (row.is_active === "Active" ? "Active" : "Inactive"),
    },
  ];
  const filterableColumns = [
    "term_and_condition",
    "branch.branch_name",
    "is_active",
  ];
  return (
    <>
      <CustomBreadcrumb>
        <button
          class="btn btn-primary"
          onClick={() => navigate("/terms-and-conditions-masters/create-terms-and-conditions")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New Term & Condition
        </button>
      </CustomBreadcrumb>
      <div className="maincontainerwrapper">
        <div className="card py-3 px-3">
          <CustomTable
            columns={columns}
            showFilters={true}
            data={termsAndConditionData}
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

export default TermsAndConditionsList;


