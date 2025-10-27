// src/components/EmployeeDetails.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function EmployeeDetails() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://dummy.restapiexample.com/api/v1/employee/${id}`)
      .then((res) => {
        setEmployee(res.data?.data ?? null);
      })
      .catch((err) => {
        console.error("Error fetching single employee:", err);
        setEmployee(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container"><p>Loading...</p></div>;

  if (!employee) return (
    <div className="container">
      <Link className="back-link" to="/">⬅ Back</Link>
      <p>No employee found.</p>
    </div>
  );

  return (
    <div className="container">
      <Link className="back-link" to="/">⬅ Back</Link>
      <h2>{employee.employee_name}</h2>
      <p><strong>ID:</strong> {employee.id}</p>
      <p><strong>Age:</strong> {employee.employee_age}</p>
      <p><strong>Salary:</strong> {employee.employee_salary}</p>
    </div>
  );
}

export default EmployeeDetails;
