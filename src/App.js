import { useState, useEffect } from "react";
import SingleLineChart from "./SingleLineChart";
import MultiLineChart from "./MultiLineChart";
export default function App() {
  const [charts, setCharts] = useState([]);
  const [error, setError] = useState(null);
  useEffect(() => {
    fetch("/data.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }
        return res.json();
      })
      .then((data) => setCharts(data))
      .catch((err) => {
        console.error("خطا در بارگذاری داده", err);
        setError("خطا در بارگذاری داده");
      });
  }, []);

  return (
    <div className="m-10 ">
      <h1 className="font-extrabold text-3xl text-center">Charts</h1>
      {/* error handling */}
      {error && (
        <p className="text-red-600 text-center my-4 font-semibold">{error}</p>
      )}
      {/* render charts */}
      {charts.map((chart, index) => {
        const isSingle = typeof chart.data[0][1] === "number";
        return (
          <div key={index}>
            <h1 className="text-red-700 mt-10">{chart.title}</h1>
            {isSingle ? (
              <SingleLineChart data={chart.data} />
            ) : (
              <MultiLineChart data={chart.data} />
            )}
          </div>
        );
      })}
    </div>
  );
}
