import { useState } from "react";

const Card = ({ title, children, removable = false }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className={`card ${collapsed ? "collapsed-card" : ""} my-4`}>
      <div className="card-header">
        <h3 className="card-title">{title}</h3>

        <div className="card-tools">
          {/* Collapse Button */}
          <button
            type="button"
            className="btn btn-tool"
            onClick={() => setCollapsed(!collapsed)}
          >
            <i className={`fas ${collapsed ? "fa-plus" : "fa-minus"}`}></i>
          </button>

          {/* Remove Button */}
          {removable && (
            <button
              type="button"
              className="btn btn-tool"
              onClick={() => setVisible(false)}
            >
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
      </div>

      {!collapsed && <div className="card-body">{children}</div>}
    </div>
  );
};

export default Card;