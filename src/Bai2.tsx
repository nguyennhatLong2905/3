import React, { useEffect, useState } from "react";
import axios from "axios";

const Bai2: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setStudents(response.data))
      .catch((error) => console.error("Lỗi khi tải dữ liệu:", error));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách sinh viên</h2>
      <ul>
        {students.map((student) => (
          <li
            key={student.id}
            onClick={() => setSelectedStudent(student)}
            style={{
              cursor: "pointer",
              color: "blue",
              marginBottom: "8px",
              textDecoration: "underline",
            }}
          >
            {student.name} - {student.email}
          </li>
        ))}
      </ul>

      {selectedStudent && (
        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <h3>Chi tiết sinh viên</h3>
          <p>
            <strong>Họ tên:</strong> {selectedStudent.name}
          </p>
          <p>
            <strong>Email:</strong> {selectedStudent.email}
          </p>
          <p>
            <strong>Địa chỉ:</strong>{" "}
            {selectedStudent.address?.street}, {selectedStudent.address?.city}
          </p>
          <p>
            <strong>Số điện thoại:</strong> {selectedStudent.phone}
          </p>
          <p>
            <strong>Công ty:</strong> {selectedStudent.company?.name}
          </p>
        </div>
      )}
    </div>
  );
};

export default Bai2;
export {}; // ✅ Dòng này giúp tránh lỗi TS1208
