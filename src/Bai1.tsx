import React, { useState } from "react";

const Bai1: React.FC = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<{ temp_C: string; desc: string } | null>(null);
  const [error, setError] = useState("");

  // Hàm gọi API
  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Vui lòng nhập tên thành phố!");
      setWeather(null);
      return;
    }

    try {
      setError("");
      const res = await fetch(`https://wttr.in/${city}?format=j1`);
      if (!res.ok) throw new Error("Không thể lấy dữ liệu!");
      const data = await res.json();

      const current = data.current_condition[0];
      setWeather({
        temp_C: current.temp_C,
        desc: current.weatherDesc[0].value,
      });
    } catch {
      setError("Không tìm thấy thành phố hoặc lỗi kết nối!");
      setWeather(null);
    }
  };

  return (
    <div style={styles.container}>
      <h2>🌦 Ứng dụng Thời tiết</h2>

      <input
        type="text"
        placeholder="Nhập tên thành phố..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={styles.input}
      />

      <button onClick={fetchWeather} style={styles.button}>
        Tra cứu
      </button>

      {error && <p style={styles.error}>{error}</p>}

      {weather && (
        <div style={styles.result}>
          <p>
            <strong>Nhiệt độ:</strong> {weather.temp_C}°C
          </p>
          <p>
            <strong>Mô tả:</strong> {weather.desc}
          </p>
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    padding: "20px",
    background: "#f0f8ff",
    borderRadius: "12px",
    width: "400px",
    marginLeft: "auto",
    marginRight: "auto",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  input: {
    padding: "10px",
    width: "70%",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    marginLeft: "10px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "6px",
    background: "#007bff",
    color: "white",
    cursor: "pointer",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
  result: {
    marginTop: "20px",
    background: "#fff",
    padding: "10px",
    borderRadius: "8px",
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
  },
};

export default Bai1;
