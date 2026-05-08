import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

/**
 * Generic reusable list table component
 * Handles pagination, status badges, and CRUD actions
 */
const ListTable = ({
  items = [],
  columns = [],
  totalPages = 0,
  onPageChange = () => {},
  onDelete = () => {},
  addLink = "",
  addLabel = "Add Item",
  emptyMessage = "No items found",
  emptyIcon = "fas fa-folder-open",
  alertComponent: AlertComponent = null,
  title = "Items",
  subtitle = "Manage your items",
}) => {
  const [page, setPage] = useState(1);

  useEffect(() => {
    onPageChange(page);
  }, [page, onPageChange]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      onDelete(id);
    }
  };

  const renderCell = (row, column) => {
    if (column.render) {
      return column.render(row);
    }

    const value = column.accessor(row);

    if (column.type === "date") {
      return value?.split("T")[0] || "-";
    }

    if (column.type === "badge") {
      const badgeClass = column.getBadgeClass(value);
      return (
        <span
          className={`badge bg-${badgeClass}-subtle text-${badgeClass} border border-${badgeClass}-subtle rounded-pill px-3 py-1 text-capitalize`}
        >
          {value}
        </span>
      );
    }

    if (column.type === "text") {
      return <span className={column.className || "text-muted"}>{value || "-"}</span>;
    }

    return value || "-";
  };

  return (
    <div className="container py-4">
      {AlertComponent && <AlertComponent />}

      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h4 className="fw-bold mb-0">{title}</h4>
          <p className="text-muted small mb-0">{subtitle}</p>
        </div>
        {addLink && (
          <Link to={addLink} className="btn btn-primary rounded-3 px-3">
            <i className="fas fa-plus me-2"></i>
            {addLabel}
          </Link>
        )}
      </div>

      {/* Table Card */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-4 py-3 text-muted fw-semibold">#</th>
                  {columns.map((col) => (
                    <th key={col.key} className="py-3 text-muted fw-semibold">
                      {col.label}
                    </th>
                  ))}
                  <th className="py-3 text-muted fw-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items?.length > 0 ? (
                  items.map((item, index) => (
                    <tr key={item._id}>
                      <td className="ps-4 text-muted">
                        {(page - 1) * 10 + index + 1}
                      </td>
                      {columns.map((col) => (
                        <td
                          key={`${item._id}-${col.key}`}
                          className={
                            col.type === "badge"
                              ? ""
                              : col.className || "text-muted"
                          }
                        >
                          {renderCell(item, col)}
                        </td>
                      ))}
                      <td>
                        <div className="d-flex gap-2">
                          {item.detailLink && (
                            <Link
                              to={item.detailLink}
                              className="btn btn-sm btn-outline-primary rounded-3"
                              title="View Detail"
                            >
                              <i className="fa fa-circle-info"></i>
                            </Link>
                          )}
                          {item.editLink && (
                            <Link
                              to={item.editLink}
                              className="btn btn-sm btn-outline-secondary rounded-3"
                              title="Edit"
                            >
                              <i className="fas fa-edit"></i>
                            </Link>
                          )}
                          { onDelete && <button
                            className="btn btn-sm btn-outline-danger rounded-3"
                            onClick={() => handleDelete(item._id)}
                            title="Delete"
                          >
                            <i className="fas fa-trash"></i>
                          </button>}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={columns.length + 2}
                      className="text-center py-5 text-muted"
                    >
                      <i className={`${emptyIcon} fs-3 d-block mb-2`}></i>
                      {emptyMessage}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="card-footer bg-transparent border-0 d-flex justify-content-end py-3 px-4">
            <ul className="pagination pagination-sm mb-0 gap-1">
              <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link rounded-3"
                  onClick={() => setPage((p) => p - 1)}
                  disabled={page === 1}
                >
                  ← Prev
                </button>
              </li>
              {[...Array(totalPages)].map((_, i) => (
                <li
                  key={i}
                  className={`page-item ${page === i + 1 ? "active" : ""}`}
                >
                  <button
                    className="page-link rounded-3"
                    onClick={() => setPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
              <li
                className={`page-item ${page === totalPages ? "disabled" : ""}`}
              >
                <button
                  className="page-link rounded-3"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={page === totalPages}
                >
                  Next →
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListTable;