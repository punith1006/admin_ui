"use client";

import React from "react";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    AreaChart,
    Area,
    PieChart,
    Pie,
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell,
} from "recharts";

// Color palette for charts
const COLORS = [
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#06b6d4",
    "#f97316",
    "#84cc16",
];

interface ChartConfig {
    type: "line" | "bar" | "area" | "pie" | "scatter";
    title: string;
    data: any[];
    xAxis: {
        dataKey: string;
        label: string;
        angle?: number;
        tickMargin?: number;
    };
    yAxis: {
        dataKey: string;
        label: string;
    };
    series: {
        dataKey: string;
        name: string;
        color: string;
        fill?: string;
        strokeDasharray?: string;
    }[];
    height?: number;
}

interface ChartRendererProps {
    config: ChartConfig;
    className?: string;
}

/**
 * Dynamic Chart Renderer Component
 * 
 * Renders different chart types based on configuration from the LLM service.
 * Supports line, bar, area, pie, and scatter charts using Recharts.
 */
const ChartRenderer: React.FC<ChartRendererProps> = ({ config, className = "" }) => {
    const { type, title, data, xAxis, yAxis, series, height = 400 } = config;

    if (!data || data.length === 0) {
        return (
            <div className={`flex h-64 items-center justify-center rounded-lg bg-gray-50 ${className}`}>
                <p className="text-gray-500">No data available for visualization</p>
            </div>
        );
    }

    const renderChart = () => {
        switch (type) {
            case "line":
                return (
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                            dataKey={xAxis.dataKey}
                            tick={{ fill: "#6b7280", fontSize: 12 }}
                            angle={xAxis.angle || 0}
                            tickMargin={xAxis.tickMargin || 5}
                        />
                        <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#fff",
                                border: "1px solid #e5e7eb",
                                borderRadius: "8px",
                                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                            }}
                        />
                        <Legend />
                        {series.map((s, idx) => (
                            <Line
                                key={idx}
                                type="monotone"
                                dataKey={s.dataKey}
                                stroke={s.color || COLORS[idx % COLORS.length]}
                                strokeWidth={2}
                                dot={{ fill: s.color || COLORS[idx % COLORS.length], r: 4 }}
                                activeDot={{ r: 6 }}
                                strokeDasharray={s.strokeDasharray}
                                name={s.name}
                            />
                        ))}
                    </LineChart>
                );

            case "bar":
                return (
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                            dataKey={xAxis.dataKey}
                            tick={{ fill: "#6b7280", fontSize: 12 }}
                            angle={xAxis.angle || 0}
                            tickMargin={xAxis.tickMargin || 5}
                        />
                        <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#fff",
                                border: "1px solid #e5e7eb",
                                borderRadius: "8px",
                                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                            }}
                        />
                        <Legend />
                        {series.map((s, idx) => (
                            <Bar
                                key={idx}
                                dataKey={s.dataKey}
                                fill={s.fill || s.color || COLORS[idx % COLORS.length]}
                                name={s.name}
                                radius={[4, 4, 0, 0]}
                            />
                        ))}
                    </BarChart>
                );

            case "area":
                return (
                    <AreaChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                            dataKey={xAxis.dataKey}
                            tick={{ fill: "#6b7280", fontSize: 12 }}
                        />
                        <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#fff",
                                border: "1px solid #e5e7eb",
                                borderRadius: "8px",
                                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                            }}
                        />
                        <Legend />
                        {series.map((s, idx) => (
                            <Area
                                key={idx}
                                type="monotone"
                                dataKey={s.dataKey}
                                stroke={s.color || COLORS[idx % COLORS.length]}
                                fill={s.fill || s.color || COLORS[idx % COLORS.length]}
                                fillOpacity={0.3}
                                name={s.name}
                            />
                        ))}
                    </AreaChart>
                );

            case "pie":
                return (
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={2}
                            dataKey={yAxis.dataKey}
                            nameKey={xAxis.dataKey}
                            label={({ name, percent }) =>
                                `${name}: ${(percent * 100).toFixed(0)}%`
                            }
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#fff",
                                border: "1px solid #e5e7eb",
                                borderRadius: "8px",
                            }}
                        />
                        <Legend />
                    </PieChart>
                );

            case "scatter":
                return (
                    <ScatterChart>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                            dataKey={xAxis.dataKey}
                            tick={{ fill: "#6b7280", fontSize: 12 }}
                            name={xAxis.label}
                        />
                        <YAxis
                            dataKey={yAxis.dataKey}
                            tick={{ fill: "#6b7280", fontSize: 12 }}
                            name={yAxis.label}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#fff",
                                border: "1px solid #e5e7eb",
                                borderRadius: "8px",
                            }}
                        />
                        <Legend />
                        <Scatter
                            name={series[0]?.name || "Data"}
                            data={data}
                            fill={series[0]?.color || COLORS[0]}
                        />
                    </ScatterChart>
                );

            default:
                return (
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey={xAxis.dataKey} tick={{ fill: "#6b7280" }} />
                        <YAxis tick={{ fill: "#6b7280" }} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey={yAxis.dataKey} fill={COLORS[0]} />
                    </BarChart>
                );
        }
    };

    return (
        <div className={`rounded-xl bg-white p-6 shadow-lg ${className}`}>
            <h3 className="mb-4 text-lg font-semibold text-gray-800">{title}</h3>
            <ResponsiveContainer width="100%" height={height}>
                {renderChart()}
            </ResponsiveContainer>
        </div>
    );
};

export default ChartRenderer;
