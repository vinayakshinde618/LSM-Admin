import React, { useEffect, useState, useMemo } from "react";
import Select from "react-select";
import { getRecords } from "../../../services/api.service";
import moment from "moment";
import Loader from "../CustomLoader/Loader";

export const CustomTable = ({
  columns,
  data = [],
  showFilters = false,
  showPagination = false,
  filterableColumns = [],
  sortableColumns = [], // New prop for sortable columns
  bordered = false,
  pageSizeOptions = [10, 25, 50, 100],
  pageIndexProp,
  onPageChange,
  onPageSizeChange,
  totalCount,
  currentPage = 1,
  filters = {},
  loading,
  setFilters = () => {},
   showItemCategoryFilter = false,
  itemCategoryOptions = [],
  selectedCategory = "",
  onCategoryChange = () => {},
}) => {
  const [pageSize, setPageSize] = useState(pageSizeOptions[0]);
  const [branchOptions, setBranchOptions] = useState([]);
  const [clientOptions, setClientOptions] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const statusOptions = [
    { label: "In Progress", value: "In Progress" },
    { label: "Pending", value: "Pending" },
    { label: "Completed", value: "Completed" },
    { label: "Dispatched", value: "Dispatched" },
    { label: "Gate Exit", value: "Gate Exit" },
  ];
  
  const schema = localStorage.getItem("schema");

  // Handle sort when column header is clicked
  const handleSort = (columnKey) => {
    let direction = 'asc';
    
    if (sortConfig.key === columnKey && sortConfig.direction === 'asc') {
      direction = 'desc';
    } else if (sortConfig.key === columnKey && sortConfig.direction === 'desc') {
      // Clicking third time removes sorting
      setSortConfig({ key: null, direction: 'asc' });
      return;
    }
    
    setSortConfig({ key: columnKey, direction });
  };

  // Client-side sorting function
  const sortData = (data, sortConfig) => {
    if (!sortConfig.key) return data;

    return [...data].sort((a, b) => {
      const aValue = getNestedValue(a, sortConfig.key);
      const bValue = getNestedValue(b, sortConfig.key);

      // Handle null/undefined values
      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return 1;
      if (bValue == null) return -1;

      // Handle different data types
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const compareResult = aValue.localeCompare(bValue);
        return sortConfig.direction === 'asc' ? compareResult : -compareResult;
      }

      // Handle numbers and dates
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  };

  // CSS-based sort indicator
  const CssSortIndicator = ({ columnKey }) => {
    return (
      <span className={`sort-indicator ${sortConfig.key === columnKey ? 'active' : ''}`}>
        <span className={`arrow-up ${sortConfig.key === columnKey && sortConfig.direction === 'asc' ? 'active' : ''}`}>
          ▲
        </span>
        <span className={`arrow-down ${sortConfig.key === columnKey && sortConfig.direction === 'desc' ? 'active' : ''}`}>
          ▼
        </span>
      </span>
    );
  };

  // Fetch branch options
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const payload = {
          modelName: "branch_masters",
          include: [
            {
              model: "wos",
              as: "workOrders",
              attributes: [],
              required: true,
              where: {
                is_active: "Active"
              }
            }
          ],
          schema: schema,
          whereCondition: {
            is_active: "Active"
          }
        };
        const responseData = await getRecords(payload, "/listBranch");
        if (responseData?.data?.length > 0) {
          setBranchOptions(
            responseData?.data?.map((item) => ({
              label: item?.branch_name,
              value: item.id,
            }))
          );
        }
      } catch (error) {
        console.error("Error fetching branches:", error);
      }
    };

    fetchBranches();
  }, []);

  // Fetch client options
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const payload = {
          modelName: "client_masters",
          include: [
            {
              model: "wos",
              as: "workOrders",
              attributes: [],
              required: true,
              where: {
                is_active: "Active"
              }
            }
          ],
          schema: schema,
          whereCondition: {
            is_active: "Active"
          }
        };
        const responseData = await getRecords(payload, "/getRecords");
        if (responseData?.data?.length > 0) {
          setClientOptions(
            responseData?.data?.map((item) => ({
              label: item.client_name,
              value: item.id,
            }))
          );
        }
      } catch (error) {
        console.error("Error fetching clients:", error);
      }
    };

    fetchClients();
  }, []);

  const handleInputChange = (columnKey, value) => {
    setFilters((prev) => ({
      ...prev,
      [columnKey]: value,
    }));
  };

  const getNestedValue = (obj, path) => {
    return path.split(".").reduce((acc, key) => acc?.[key], obj);
  };

  // Apply filtering and sorting to data
  const processedData = useMemo(() => {
    let result = Array.isArray(data) ? data : [];

    // Apply filtering
    if (filterableColumns.length > 0) {
      result = result.filter((row) =>
        filterableColumns.every((colKey) => {
          if (!filters[colKey]) return true;
          
          const backendFilteredFields = ["is_outsource", "is_active"];
          if (backendFilteredFields.includes(colKey)) {
            return true;
          }
          
          const value = getNestedValue(row, colKey);
          return value
            ?.toString()
            .toLowerCase()
            .includes(filters[colKey]?.toLowerCase());
        })
      );
    }

    // Apply sorting
    if (sortConfig.key) {
      result = sortData(result, sortConfig);
    }

    return result;
  }, [data, filters, sortConfig, filterableColumns]);

  const totalPages = Math.ceil(totalCount / pageSize) || 1;

  const isDateColumn = (colKey) => {
    return colKey === "order_date" || colKey === "delivery_date" || colKey === "manufacturing_date" || colKey === "createdAt";
  };

  const isDropdownColumn = (colKey) => {
    return colKey === "client.client_name" || colKey === "branch.branch_name";
  };

  const getOptionsForColumn = (colKey) => {
    if (colKey === "client.client_name") return clientOptions;
    if (colKey === "branch.branch_name") return branchOptions;
    return [];
  };

  const isStatusColumn = (col) => {
    return col.key === "status" && col.label == "Status";
  };

  // Check if column is sortable
  const isSortableColumn = (columnKey) => {
    return sortableColumns.includes(columnKey);
  };

  return (
    <div className="table-container">
      {showPagination && (
        <div className="d-flex justify-content-start mb-2 gap-2">
         
   
          <div>
            Show{" "}
            <select
              className="form-select d-inline-block mx-2"
              style={{ width: "80px" }}
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                onPageSizeChange(Number(e.target.value));
                onPageChange(1);
              }}>
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>{" "}
            entries
          </div>
            {/* 🔽 Item Category Dropdown (Optional) */}
           {showItemCategoryFilter && (
      <div className="d-flex align-items-center gap-2">
        <Select
          id="tableCategoryFilter"
          classNamePrefix="react-select"
          value={itemCategoryOptions.find((opt) => opt.value === selectedCategory)}
          onChange={(selected) => onCategoryChange(selected?.value || "")}
          options={itemCategoryOptions}
          placeholder="All Categories"
          isClearable
          isSearchable
          menuPortalTarget={document.body}
          styles={{
            control: (base) => ({
              ...base,
              minHeight: "32px",
              height: "32px",
              fontSize: "13px",
              width: "220px",
            }),
            dropdownIndicator: (base) => ({ ...base, padding: "4px" }),
            clearIndicator: (base) => ({ ...base, padding: "4px" }),
          }}
        />
      </div>
    )}
        </div>
        
      )}
      <table
        className={`table table-hover custom-table ${
          bordered ? "table-bordered" : ""
        }`}>
        <thead>
          <tr style={{fontSize:"13px",textTransform:"capitalize"}}>
            {columns?.map((col, index) => (
              <th 
                key={index}
                onClick={() => isSortableColumn(col.key) && handleSort(col.key)}
                style={{ 
                  cursor: isSortableColumn(col.key) ? 'pointer' : 'default',
                  position: 'relative'
                }}
                className={isSortableColumn(col.key) ? 'sortable-column' : ''}
              >
                <div className="d-flex align-items-center justify-content-between">
                  <span>{col.label}</span>
                  {isSortableColumn(col.key) && (
                    <CssSortIndicator columnKey={col.key} />
                  )}
                </div>
              </th>
            ))}
          </tr>

          {showFilters && (
            <tr>
              {columns?.map((col, index) => {
                if (filterableColumns.includes(col.key)) {
                  return (
                    <th key={index}>
                      {isStatusColumn(col) ? (
                        <Select
                          className="basic-single font-size-13"
                          isClearable={true}
                          isSearchable={false}
                          name={col.key}
                          options={statusOptions}
                          placeholder={`Select ${col.label}`}
                          value={statusOptions.find(
                            (option) => option.value === filters[col.key]
                          )}
                          onChange={(selectedOption) =>
                            handleInputChange(
                              col.key,
                              selectedOption ? selectedOption.value : ""
                            )
                          }
                          menuPortalTarget={document.body}
                          styles={{
                            control: (base) => ({
                              ...base,
                              minHeight: "32px",
                              height: "32px",
                            }),
                            dropdownIndicator: (base) => ({
                              ...base,
                              padding: "4px",
                            }),
                            clearIndicator: (base) => ({
                              ...base,
                              padding: "4px",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }),
                          }}
                        />
                      ) : isDateColumn(col.key) ? (
                        <input
                          type="date"
                          className="form-control font-size-13"
                          placeholder={`Select ${col.label}`}
                          value={filters[col.key]}
                          onChange={(e) => {
                            const dateValue = e.target.value;
                            const formattedDate = dateValue
                              ? moment(dateValue).format("YYYY-MM-DD")
                              : "";
                            handleInputChange(col.key, formattedDate);
                          }}
                        />
                      ) : isDropdownColumn(col.key) ? (
                        <Select
                          className="basic-single font-size-13"
                          classNamePrefix="select"
                          isClearable={true}
                          isSearchable={true}
                          name={col.key}
                          options={getOptionsForColumn(col.key)}
                          placeholder={`Select ${col.label}`}
                          value={getOptionsForColumn(col.key).find(
                            (option) =>
                              option?.label?.toString() === filters[col.key]
                          )}
                          onChange={(selectedOption) =>
                            handleInputChange(
                              col.key,
                              selectedOption ? selectedOption.label : ""
                            )
                          }
                          menuPortalTarget={document.body}
                          styles={{
                            control: (base) => ({
                              ...base,
                              minHeight: "32px",
                              height: "32px",
                              fontSize: "13px",
                            }),
                            dropdownIndicator: (base) => ({
                              ...base,
                              padding: "4px",
                            }),
                            clearIndicator: (base) => ({
                              ...base,
                              padding: "4px",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }),
                          }}
                        />
                      ) : (
                        <input
                          type={isDateColumn(col.key) ? "date" : "text"}
                          className="form-control font-size-13"
                          style={{fontSize:"13px",textTransform:"capitalize"}}
                          placeholder={`Search ${col.label}`}
                          value={filters[col.key]}
                          onChange={(e) =>
                            handleInputChange(col.key, e.target.value)
                          }
                        />
                      )}
                    </th>
                  );
                }
                return <th key={index}></th>;
              })}
            </tr>
          )}
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-4">
                <Loader size={60} blur={false} isList={true} />
              </td>
            </tr>
          ) : processedData?.length > 0 ? (
            processedData?.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns?.map((col, colIndex) => (
                  <td key={colIndex} className="font-size-13 text-muted">
                    {col.render
                      ? col.render(row, rowIndex) || "ー"
                      : getNestedValue(row, col.key)}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="text-center text-muted">
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {showPagination && (
        <div className="d-flex justify-content-end mt-2">
          <div className="d-flex align-items-center">
            <button
              className="btn btn-primary mx-1"
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}>
              &laquo;
            </button>
            <button
              className="btn btn-primary mx-1"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}>
              &lt;
            </button>
            <span className="mx-2">
              Page {currentPage} of {totalPages}
            </span>
            <button
              className="btn btn-primary mx-1"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}>
              &gt;
            </button>
            <button
              className="btn btn-primary mx-1"
              onClick={() => onPageChange(totalPages)}
              disabled={currentPage >= totalPages}>
              &raquo;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};