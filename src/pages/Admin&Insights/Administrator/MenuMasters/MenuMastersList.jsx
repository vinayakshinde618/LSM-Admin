import React, { useCallback, useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { Edit, Eye } from "react-feather";
import { uploadExelFile } from "../../../../services/api.service";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";

const MenuMastersList = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
   const { alertState, showAlert, closeAlert } = useCustomAlert();
  const [filters, setFilters] = useState({
    menu_name: "",
    menu_url: "",
    // is_child: "",
    // sequence: "",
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
    modelName: "menu_masters",
    schema: schema,
    search: {
      searchKeyword: searchKeyword,
     field_name: [
            "menu_name",
            "menu_url",
            "is_active"
        ]
    },
    pagination: {
      page: page,
      pageSize: pageSize,
    },
  };
  const {
    data: itemCategoryData,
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
    setPage(1); // reset to first page when filters change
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
                navigate(`/menu-masters/view-menu-masters/${row?.id}`);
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
                navigate(`/menu-masters/update-menu-masters/${row?.id}`);
              }}>
              <Edit size={18} color="#32CD32" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "menu_name",
      label: "Menu Name",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">{row.menu_name}</span>
          <br />
        </div>
      ),
    },
     {
      key: "menu_url",
      label: "Menu URL",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">{row.menu_url}</span>
          <br />
        </div>
      ),
    },
    //  {
    //   key: "is_child",
    //   label: "Is Child",
    //   render: (row) => (
    //     <div className="row-action-container">
    //       <span className="text-muted">{row.is_child === true ? "Yes" : "No"}</span>
    //       <br />
    //     </div>
    //   ),
    // },
    //  {
    //   key: "sequence",
    //   label: "Sequence",
    //   render: (row) => (
    //     <div className="row-action-container">
    //       <span className="text-muted">{row.sequence}</span>
    //       <br />
    //     </div>
    //   ),
    // },
    {
      key: "is_active",
      label: "Status",
      render: (row) => (row.is_active),
    },
  ];
  const filterableColumns = ["menu_name","menu_url", "is_active"];
  const handleFileSelect = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
    
        // Validate file type first
        const fileExtension = file.name.split(".").pop().toLowerCase();
        if (fileExtension !== "xlsx" && fileExtension !== "xls") {
          await showAlert({
            title: "Error",
            message: "Please select a valid Excel file.",
            icon: "error",
            confirmText: "OK",
            cancelText: "",
          });
    
          return;
        }
    
        setSelectedFile(file);
    
        const result = await showAlert({
          title: "Import",
          message: `Are you sure you want to import the file "${file.name}"?`,
          icon: "question",
          confirmText: "Yes, Import",
          cancelText: "Cancel",
        });
    
        if (result.isConfirmed) {
          try {
            const createdBy = JSON.parse(localStorage.getItem("userId"));
            const organizationId = JSON.parse(
              localStorage.getItem("organizationId")
            );
    
            const schema = localStorage.getItem("schema");
    
            const res = await uploadExelFile(
              "menu-masters",
              file,
              `/importMenuMasters?createdBy=${createdBy}&organization_id=${organizationId}&schema=${schema}`
            );
    
            if (res?.code === 1 || res?.success === true) {
              await showAlert({
                title: "Success",
                message: "File imported successfully!",
                icon: "success",
              });
            } else {
              await showAlert({
                title: "Error",
                message: "Something went wrong!",
                icon: "error",
                confirmText: "OK",
                cancelText: "",
              });
            }
          } catch (error) {
            await showAlert({
              title: "Error",
              message: "Something went wrong!",
              icon: "error",
              confirmText: "OK",
              cancelText: "",
            });
            console.error("Upload error:", error);
          } 
        }
    
        // Reset file input in both cases
        document.getElementById("fileInput").value = "";
        setSelectedFile(null);
      };
  return (
    <>
      <CustomBreadcrumb>
          {/* <button
          className="btn btn-success m-2"
          onClick={() => document.getElementById("fileInput").click()}
          style={{ fontSize: "13px" }}>
          Import
        </button>
        <input
          type="file"
          id="fileInput"
          style={{ display: "none" }}
          accept=".xlsx, .xls"
          onChange={handleFileSelect}
        /> */}
        <button
          class="btn btn-primary"
          onClick={() => navigate("/menu-masters/create-menu-masters")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New Menu
        </button>
      </CustomBreadcrumb>
      <CustomModal
              isOpen={alertState.isOpen}
              onClose={closeAlert}
              title={alertState.title}
              message={alertState.message}
              icon={alertState.icon}
              confirmText={alertState.confirmText}
              cancelText={alertState.cancelText}
              resolve={alertState.resolve}
            />
      <div className="maincontainerwrapper">
        <div className="card py-3 px-3">
          <CustomTable
            columns={columns}
            showFilters={true}
            data={itemCategoryData}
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

export default MenuMastersList;
