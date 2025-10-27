// src/components/EmployeeList.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import EmployeeCard from "./EmployeeCard";
import SearchBar from "./SearchBar";
import { useNavigate } from "react-router-dom";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [display, setDisplay] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    // fetch all employees
    axios
      .get("https://dummy.restapiexample.com/api/v1/employees")
      .then((res) => {
        const data = res.data?.data ?? [];
        setEmployees(data);
        setDisplay(data);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        // fallback: empty array (or you can set mock data)
        setEmployees([]);
        setDisplay([]);
      });
  }, []);

  // search by id (exact match). If id empty -> show all
  const handleSearch = (id) => {
    if (!id) {
      setDisplay(employees);
      return;
    }
    const n = parseInt(id, 10);
    if (Number.isNaN(n)) {
      setDisplay([]);
      return;
    }
    const result = employees.filter((e) => e.id === n);
    setDisplay(result);
  };

  const handleDelete = (id) => {
    setEmployees((prev) => prev.filter((p) => p.id !== id));
    setDisplay((prev) => prev.filter((p) => p.id !== id));
    setSelected((s) => {
      const copy = new Set(s);
      copy.delete(id);
      return copy;
    });
  };

  const toggleSelect = (id) => {
    setSelected((s) => {
      const copy = new Set(s);
      if (copy.has(id)) copy.delete(id);
      else copy.add(id);
      return copy;
    });
  };

  const deleteSelected = () => {
    if (selected.size === 0) return;
    const ids = new Set(selected);
    setEmployees((prev) => prev.filter((p) => !ids.has(p.id)));
    setDisplay((prev) => prev.filter((p) => !ids.has(p.id)));
    setSelected(new Set());
  };

  return (
    <div className="container">
      <h1>Employee Dashboard</h1>
      <p className="lead">Search by ID, click a card to view details. Delete edits are local (not in DB).</p>

      <SearchBar onSearch={handleSearch} onClear={() => setDisplay(employees)} />

      <div style={{ marginBottom: 12 }}>
        <button className="btn" onClick={() => setDisplay(employees)}>Show All</button>
        <button className="btn" style={{ marginLeft: 8 }} onClick={deleteSelected}>Delete Selected</button>
      </div>

      <div className="card-container">
        {display.length === 0 ? (
          <p>No results.</p>
        ) : (
          display.map((emp) => (
            <EmployeeCard
              key={emp.id}
              employee={emp}
              onDelete={() => handleDelete(emp.id)}
              onClick={() => navigate(`/employee/${emp.id}`)}
              onToggleSelect={() => toggleSelect(emp.id)}
              isSelected={selected.has(emp.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default EmployeeList;
