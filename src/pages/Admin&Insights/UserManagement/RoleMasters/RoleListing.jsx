import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { useCallback, useEffect, useState } from "react";
import { Edit, Eye } from "react-feather";
import { downloadFile, getRecords, uploadExelFile } from "../../../../services/api.service";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import ImportModal from "../../../../components/common/ImportModal/ImportModal";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";

const RoleMastersList = () => {
  const navigate = useNavigate();
  const [showImportModal, setShowImportModal] = useState(false);
  const [filters, setFilters] = useState({ role_name: "", is_active: "" });
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const {
    page,
    pageSize,
    nextPage,
    previousPage,
    lastPage,
    firstPage,
    handlePageSizeChange,
    setPage,
    setPageSize,
  } = usePagination();

  const searchKeyword = Object.values(filters).filter(Boolean).join(" ");
  const schema = localStorage.getItem("schema");
  const payload = {
    modelName: "role_masters",
    schema: schema,
    search: {
      searchKeyword: searchKeyword,
      field_name: ["role_name", "is_active"],
    },
    pagination: {
      page: page,
      pageSize: pageSize,
    },
  };

  const {
    data: roles,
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

  const downloadSampleExcel = async () => {
    try {
      // Show loading state if needed
      setShowImportModal(false);

      // Download the file from API
      await downloadFile(
        "/roles/download-format",
        {
          usePythonApi: true, // Use pythonApiUrl for this endpoint
          fileName: "Role_Masters_Template.xlsx"
        }
      );

      // Show success message
      await showAlert({
        title: "Success",
        message: "Sample template downloaded successfully!",
        icon: "success",
        confirmText: "OK",
      });

    } catch (error) {
      console.error('Error downloading sample file:', error);
    }
  };
  const handleImportClick = () => {
    setShowImportModal(true);
  };

  const handleImportFile = () => {
    document.getElementById("fileInput").click();
  };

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

    const result = await showAlert({
      title: "Import",
      message: `Are you sure you want to import the file "${file.name}"?`,
      icon: "question",
      confirmText: "Yes, Import",
      cancelText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        const res = await uploadExelFile(
          "", // Empty folderPath for role import
          file,
          "/roles/import",
          {
            useSchemaPayload: true, // Use schema_name instead of folderPath
            usePythonApi: true,     // Use pythonApiUrl instead of apiUrl
          }
        );

        if (res?.code === 1 || res?.success === true) {
          await showAlert({
            title: "Success",
            message: "File imported successfully!",
            icon: "success",
          });
          // Refresh the data after successful import
          // You might need to add a refetch function to your useFetchList hook
        } else {
          await showAlert({
            title: "Error",
            message: res?.message || "Something went wrong!",
            icon: "error",
            confirmText: "OK",
            cancelText: "",
          });
        }
      } catch (error) {
        await showAlert({
          title: "Error",
          message: error.message || "Something went wrong!",
          icon: "error",
          confirmText: "OK",
          cancelText: "",
        });
        console.error("Upload error:", error);
      }
    }

    // Reset file input in both cases
    document.getElementById("fileInput").value = "";
    setShowImportModal(false);
  };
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
                navigate(`/role-masters/view-role/${row?.id}`);
              }}>
              <Eye size={18} color="#3385ff" />
            </button>

            <button
              title="Edit"
              type="button"
              className="btn btn-sm p-0 fw-bold text-muted"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/role-masters/update-role/${row?.id}`);
              }}>
              <Edit size={18} color="#32CD32" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "role_name",
      label: "Role",
      render: (row) => (
        <div className="row-action-container">
          <span className="text-muted">{row?.role_name}</span>
          <br />
        </div>
      ),
    },
    {
      key: "is_active",
      label: "Status",
      render: (row) => (row?.is_active === true ? "Active" : "Inactive"),
    },
  ];

  const filterableColumns = ["role_name", "is_active"];

  return (
    <>
      <CustomBreadcrumb>
        <button
          className="btn btn-success m-2"
          onClick={handleImportClick}
          style={{ fontSize: "13px" }}>
          Import
        </button>
        <input
          type="file"
          id="fileInput"
          style={{ display: "none" }}
          accept=".xlsx, .xls"
          onChange={handleFileSelect}
        />
        <button
          className="btn btn-primary"
          onClick={() => navigate("/role-masters/create-role")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New Role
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
      {/* Import Modal */}
      <ImportModal
        isOpen={showImportModal}
        onClose={() => setShowImportModal(false)}
        onImport={handleImportFile}
        onDownloadSample={downloadSampleExcel}
        modalTitle="Import Role Masters"
        importTitle="📤 Import Excel File for Roles"
        importDescription="Upload an Excel file with role master data"
        downloadTitle="📥 Download Role Template"
        downloadDescription="Get a pre-formatted Excel template for role data"
      />

      <div className="maincontainerwrapper">
        <div className="card py-3 px-3">
          <CustomTable
            columns={columns}
            showFilters={true}
            data={roles}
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

export default RoleMastersList;