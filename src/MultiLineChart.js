import { useEffect, useRef } from "react";
import * as d3 from "d3";

function MultiLineChart({ data }) {
  const svgRef = useRef();
  useEffect(() => {
    const width = 700;
    const height = 400;
    const margin = {
      top: 30,
      left: 50,
      bottom: 30,
      right: 20,
    };
    const series = [[], [], []];
    data.forEach(([x, values]) => {
      values.forEach((v, i) => {
        if (v !== null) series[i].push([x, v]);
      });
    });

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();
    svg.attr("width", width).attr("height", height);

    const xScale = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d[0]))
      .range([margin.left, width - margin.right]);
    const allY = data.flatMap((d) => d[1].filter((v) => v !== null));

    const yScale = d3
      .scaleLinear()
      .domain([d3.min(allY), d3.max(allY)])
      .nice()
      .range([height - margin.bottom, margin.top]);
    const line = d3
      .line()
      .x((d) => xScale(d[0]))
      .y((d) => yScale(d[1]));

    const colors = ["blue", "green", "red"];
    series.forEach((s, i) => {
      svg
        .append("path")
        .datum(s)
        .attr("fill", "none")
        .attr("stroke", colors[i])
        .attr("stroke-width", 0.5)
        .attr("d", line);
    });

    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(xScale));

    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(yScale));
  }, [data]);
  return (
    <>
      <h1 className="font-bold mt-10">multi Line Chart</h1>

      <svg ref={svgRef}></svg>
    </>
  );
}

export default MultiLineChart;
