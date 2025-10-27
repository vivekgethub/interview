// src/components/EmployeeCard.jsx
import React from "react";

function EmployeeCard({ employee, onDelete, onClick, onToggleSelect, isSelected }) {
  // stopPropagation used on buttons so clicking them doesn't trigger card click navigation
  return (
    <div className="card" onClick={onClick}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>{employee.employee_name}</h3>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => { e.stopPropagation(); onToggleSelect(); }}
          title="Select"
        />
      </div>
      <p>Age: {employee.employee_age}</p>
      <p>Salary: {employee.employee_salary}</p>

      <div className="btn-group">
        <button className="btn delete" onClick={(e) => { e.stopPropagation(); onDelete(); }}>
          Delete
        </button>
        <button className="btn edit" onClick={(e) => { e.stopPropagation(); alert("Edit UI placeholder"); }}>
          Edit
        </button>
      </div>
    </div>
  );
}

export default EmployeeCard;
