import React, { useState, useEffect } from "react";
import Select from "react-select";
import { getRecords } from "../../../services/api.service";
import { useNavigate } from "react-router-dom";

export const CustomTableExpandedRow = ({
  columns,
  data = [],
  showFilters = false,
  showPagination = false,
  filterableColumns = [],
  bordered = false,
  pageSizeOptions = [10, 25, 50, 100],
  pageIndexProp, // External page index from parent
  onPageChange, // Callback to update parent when page changes
  onPageSizeChange,
  totalCount,
  currentPage = 1,
  setOrderFilter,
  expandedRows = {},
  onBomItemClick,
}) => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({});
  const [pageSize, setPageSize] = useState(pageSizeOptions[0]);

  const [orderSelect, setOrderSelect] = useState(null);
  const [orderOptions, setOrderOptions] = useState([]);

  useEffect(() => {
    getWorkOrderData();
  }, []);

  const getWorkOrderData = async (wo_id) => {
    try {
      const payload = {
        modelName: "work_orders",
        schema: "public",
        relations: [
          {
            module: "work_order_items",
            moduleAs: "workOrderItems",
          },
        ],
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        // const filterdData = responseData?.data?.map((item) => ({
        //   label: item?.order_number,
        //   value: item?.id,
        // }));
        const filterdData = [
          { label: "All", value: "all" },
          ...responseData?.data?.map((item) => ({
            label: item?.order_number,
            value: item?.id,
          })),
        ];
        setOrderOptions(filterdData);
        setOrderSelect([{ label: "All", value: "all" }]);
        setOrderFilter([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // const handleOrderSelect = (options) => {
  //   setOrderSelect(options);
  //   setOrderFilter(options.map((item) => item?.value));
  // };
  const handleOrderSelect = (options) => {
    if (!options) {
      setOrderSelect([]);
      setOrderFilter([]);
      return;
    }
  
    // Check if "All" is selected
    const isAllSelected = options.some((opt) => opt.value === "all");
  
    if (isAllSelected) {
      // If "All" is selected, reset selection to only include "All"
      setOrderSelect([{ label: "All", value: "all" }]);
      setOrderFilter([]); // or send all IDs if needed
    } else {
      setOrderSelect(options);
      setOrderFilter(options.map((item) => item?.value));
    }
  };

  const handleInputChange = (columnKey, value) => {
    setFilters((prev) => ({
      ...prev,
      [columnKey]: value,
    }));
  };

  const filteredData = Array.isArray(data)
    ? data.filter((row) =>
      filterableColumns.every((colKey) => {
        if (!filters[colKey]) return true;
        return row[colKey]
          ?.toString()
          .toLowerCase()
          .includes(filters[colKey].toLowerCase());
      })
    )
    : [];
  const totalPages = Math.ceil(totalCount / pageSize) || 1;

  return (
    <div className="table-container">
      <div className="mb-3 col-12 col-sm-3">
        <Select
          className={`font-size-13`}
          options={orderOptions}
          value={orderSelect}
          onChange={handleOrderSelect}
          placeholder="Select Order"
          isSearchable
          isClearable
          isMulti
        />
      </div>
      {showPagination && (
        <div className="d-flex justify-content-start mb-2">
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
        </div>
      )}
      <table
        className={`table table-hover custom-table ${bordered ? "table-bordered" : ""
          }`}>
        <thead>
          <tr>
            {columns?.map((col, index) => (
              <th key={index}>{col.label}</th>
            ))}
          </tr>

          {showFilters && (
            <tr>
              {columns?.map((col, index) => {
                // Render filters only for the filterable columns
                if (filterableColumns.includes(col.key)) {
                  return (
                    <th key={index}>
                      <input
                        type="text"
                        className="form-control font-size-13"
                        placeholder={`Search ${col.label}`}
                        value={filters[col.key] || ""}
                        onChange={(e) =>
                          handleInputChange(col.key, e.target.value)
                        }
                      />
                    </th>
                  );
                }
                return <th key={index}></th>;
              })}
            </tr>
          )}
        </thead>
        <tbody>
          {filteredData?.length > 0 ? (
            filteredData?.flatMap((row, rowIndex) => [
              <tr key={`row-${rowIndex}`}>
                {columns?.map((col, colIndex) => (
                  <td key={colIndex} className="font-size-13 text-muted">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>,
              expandedRows[row?.id] && (
                <tr key={`bom-${rowIndex}`} className="bg-light">
                  <td></td>
                  <td colSpan={columns.length}>
                    <div>
                      <ul className="list-unstyled m-0">
                        {row?.bom_details.bom_items?.map((bomItem, bomIndex) => (
                          <li key={bomIndex} className="mb-2">
                            <button
                              className="btn btn-link p-0 text-primary text-decoration-underline"
                              style={{ fontSize: "15px" }}
                              // onClick={() => {
                              //   navigate(
                              //     `/quality-assurance-checklists/update-quality-assurance-checklist/${row.id}`,
                              //     {
                              //       state: {
                              //         workOrderItemId: row.id,
                              //         orderId: row.work_order_id,
                              //         itemId: row.item_details.id,
                              //         bomId: bomItem.bomId,
                              //       },
                              //     }
                              //   )
                              // }}
                              onClick={() =>
                                onBomItemClick
                                  ? onBomItemClick({ row, bomItem }) : ''
                                  // : navigate(
                                  //     `/quality-assurance-checklists/update-quality-assurance-checklist/${row.id}`,
                                  //     {
                                  //       state: {
                                  //         workOrderItemId: row.id,
                                  //         orderId: row.work_order_id,
                                  //         itemId: row.item_details.id,
                                  //         bomId: bomItem.bomId,
                                  //       },
                                  //     }
                                  //   )
                              }
                            >
                              {bomItem.item_name}
                            </button>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </td>
                </tr>
              ),
            ])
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
            {/* First Page */}
            <button
              className="btn btn-primary mx-1"
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}>
              &laquo;
            </button>

            {/* Previous Page */}
            <button
              className="btn btn-primary mx-1"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}>
            </button>

            <span className="mx-2">
              Page {currentPage} of {totalPages}
            </span>

            {/* Next Page */}
            <button
              className="btn btn-primary mx-1"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}>
            </button>

            {/* Last Page */}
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