import { useState } from "react";
import "./App.css";

function App() {
  const [selectedDate, setSelectedDate] = useState(null);

  const events = {
    "2025-10-10": [{ title: "Meeting", desc: "Project discussion" }],
    "2025-10-15": [{ title: "Presentation", desc: "Team progress" }],
  };

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h2>📅 Simple Calendar</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5 }}>
        {days.map((d) => {
          const key = `2025-10-${String(d).padStart(2, "0")}`;
          return (
            <button
              key={d}
              onClick={() => setSelectedDate(key)}
              style={{
                padding: 10,
                background: selectedDate === key ? "lightblue" : "#eee",
                border: "1px solid #ccc",
                borderRadius: 5,
              }}
            >
              {d}
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 20 }}>
        {selectedDate && events[selectedDate] ? (
          events[selectedDate].map((e, i) => (
            <div key={i}>
              <h4>{e.title}</h4>
              <p>{e.desc}</p>
            </div>
          ))
        ) : selectedDate ? (
          <p>No events on this date</p>
        ) : (
          <p>Select a date to see events</p>
        )}
      </div>
    </div>
  );
}

export default App;
