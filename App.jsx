import { useState, useEffect } from "react";
import BarChart from "./component/BarChart";
import BubbleChart from "./component/BubbleChart";
import LineChart from "./component/LineChart";
import MixedChart from "./component/MixedChart";
import PieChart from "./component/PieChart";
import RadarChart from "./component/RadarChart";
import ScatterChart from "./component/ScatterChart";
import DoughnutChart from "./component/Doughnutchart";

export default function App() {
  const [coins, setCoins] = useState([]);
  const [activeChart, setActiveChart] = useState("bar");
  const [sortType, setSortType] = useState("high");
  const [enableSort, setEnableSort] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=10",
      );
      const data = await res.json();
      setCoins(data);
    }
    fetchData();
  }, []);

  const displayCoins = enableSort
    ? [...coins].sort((a, b) =>
        sortType === "high"
          ? b.current_price - a.current_price
          : a.current_price - b.current_price,
      )
    : coins;

  return (
    <div style={{ padding: 20 }}>
      <h2>Crypto Dashboard</h2>

      {/* 📊 Chart Switch */}
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setActiveChart("bar")}>Bar</button>
        <button onClick={() => setActiveChart("bubble")}>Bubble</button>
        <button onClick={() => setActiveChart("line")}>Line</button>
        <button onClick={() => setActiveChart("mix")}>Mixed</button>
        <button onClick={() => setActiveChart("pie")}>Pie</button>
        <button onClick={() => setActiveChart("radar")}>Radar</button>
        <button onClick={() => setActiveChart("scatter")}>Scatter</button>
        <button onClick={() => setActiveChart("doughnut")}>doughnut</button>
      </div>

      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setEnableSort(true)}>Apply Sort</button>
        <button onClick={() => setEnableSort(false)}>Original</button>

        <button onClick={() => setSortType("high")}>High → Low</button>
        <button onClick={() => setSortType("low")}>Low → High</button>
      </div>

      {activeChart === "bar" && <BarChart coins={displayCoins} />}
      {activeChart === "bubble" && <BubbleChart coins={displayCoins} />}
      {activeChart === "line" && <LineChart coins={displayCoins} />}
      {activeChart === "mix" && <MixedChart coins={displayCoins} />}
      {activeChart === "pie" && <PieChart coins={displayCoins} />}
      {activeChart === "radar" && <RadarChart coins={displayCoins} />}
      {activeChart === "scatter" && <ScatterChart coins={displayCoins} />}
      {activeChart === "doughnut" && <DoughnutChart coins={displayCoins} />}
    </div>
  );
}
