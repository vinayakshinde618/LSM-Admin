import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { useCallback, useEffect, useState } from "react";
import { Edit, Eye } from "react-feather";

const StateMastersList = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    state_name: "",
    "country.country_name": "",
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
    modelName: "state_masters",
    schema: schema,
    include: [
      {
        model: "country_masters",
        as: "country",
        where: {
          is_active: "Active",
        },
      },
      {
        model: "user_masters",
        as: "createdBy",
        where: {
          is_active: "Active",
        },
      },
      {
        model: "user_masters",
        as: "updatedBy",
        where: {
          is_active: "Active",
        },
      },
    ],
    search: {
      searchKeyword: searchKeyword,
      field_name: ["state_name", "country.country_name", "is_active"],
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
                navigate(`/state-masters/view-state/${row?.id}`);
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
                navigate(`/state-masters/update-state/${row?.id}`);
              }}>
              <Edit size={18} color="#32CD32" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "country.country_name",
      label: "Country",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">{row?.country?.country_name}</span>
        </div>
      ),
    },
    {
      key: "state_name",
      label: "State",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">{row?.state_name}</span>
          <br />
        </div>
      ),
    },

    {
      key: "is_active",
      label: "Status",
      render: (row) => (row?.is_active === "Active" ? "Active" : "Inactive"),
    },
  ];
  const filterableColumns = ["country.country_name", "state_name", "is_active"];
  return (
    <>
      <CustomBreadcrumb>
        <button
          class="btn btn-primary"
          onClick={() => navigate("/state-masters/create-state")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New State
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

export default StateMastersList;
