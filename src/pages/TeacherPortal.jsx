import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Papa from "papaparse";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function TeacherPortal() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);

  const handleLogout = () => navigate("/");

  // CSV upload handler
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        // Convert marks to numbers
        const data = results.data.map((row) => ({
          name: row.name,
          math: Number(row.math),
          science: Number(row.science),
          english: Number(row.english),
        }));
        setStudents(data);
      },
    });
  };

  const studentWithPercent = students.map((s) => {
    const total = s.math + s.science + s.english;
    const percent = (total / 300) * 100;
    return { ...s, total, percent: percent.toFixed(2) };
  });

  const chartData = {
    labels: students.map((s) => s.name),
    datasets: [
      { label: "Math", data: students.map((s) => s.math), backgroundColor: "rgba(75,192,192,0.6)" },
      { label: "Science", data: students.map((s) => s.science), backgroundColor: "rgba(255,206,86,0.6)" },
      { label: "English", data: students.map((s) => s.english), backgroundColor: "rgba(153,102,255,0.6)" },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { position: "top" }, title: { display: true, text: "Student Marks Analysis" } },
  };

  return (
    <div className="page-container teacher-page">
      <div className="info-card">
        <h2>Teacher Portal</h2>
        <p>Upload a CSV file to view student marks and analysis.</p>

        {/* CSV Upload */}
        <input type="file" accept=".csv" onChange={handleFileUpload} style={{ marginTop: "15px" }} />

        {/* Student Table */}
        {students.length > 0 && (
          <>
            <table style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f0f0f0" }}>
                  <th>Name</th>
                  <th>Math</th>
                  <th>Science</th>
                  <th>English</th>
                  <th>Total</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {studentWithPercent.map((s, idx) => (
                  <tr key={idx} style={{ textAlign: "center", borderBottom: "1px solid #ccc" }}>
                    <td>{s.name}</td>
                    <td>{s.math}</td>
                    <td>{s.science}</td>
                    <td>{s.english}</td>
                    <td>{s.total}</td>
                    <td>{s.percent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Bar Chart */}
            <div style={{ marginTop: "40px" }}>
              <Bar data={chartData} options={chartOptions} />
            </div>
          </>
        )}

        {/* Logout */}
        <button onClick={handleLogout} className="btn btn-red" style={{ marginTop: "30px" }}>
          Logout
        </button>
      </div>
    </div>
  );
}
