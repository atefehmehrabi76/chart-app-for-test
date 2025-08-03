import React, { useRef, useEffect } from "react";
import * as d3 from "d3";

function SingleLineChart({ data }) {
  const svgRef = useRef();
  useEffect(() => {
    const filteredData = data.filter(([x, y]) => y !== null);
    const width = 700;
    const height = 500;
    const margin = {
      top: 30,
      left: 40,
      right: 30,
      bottom: 30,
    };
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();
    svg.attr("width", width).attr("height", height);
    const xScale = d3
      .scaleLinear()
      .domain(d3.extent(filteredData, (d) => d[0]))
      .range([margin.left, width - margin.right]);
    const yScale = d3
      .scaleLinear()
      .domain(d3.extent(filteredData, (d) => d[1]))
      .nice()
      .range([height - margin.bottom, margin.top]);
    const line = d3
      .line()
      .x((d) => xScale(d[0]))
      .y((d) => yScale(d[1]));
    svg
      .append("path")
      .datum(filteredData)
      .attr("fill", "none")
      .attr("stroke", "skyblue")
      .attr("stroke-width", 2)
      .attr("d", line);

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
      <h1 className=" font-bold mt-10">Single Line Chart</h1>
      <svg ref={svgRef}></svg>
    </>
  );
}

export default SingleLineChart;
