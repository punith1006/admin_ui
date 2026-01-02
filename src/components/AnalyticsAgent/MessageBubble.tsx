"use client";

import React from "react";
import ChartRenderer from "./ChartRenderer";

interface MetricCard {
    label: string;
    value: string | number;
    trend?: string;
    trendDirection?: "up" | "down" | "neutral";
    color?: string;
}

interface MessageContent {
    type: "text" | "sql" | "data" | "analysis" | "chart" | "metrics" | "error" | "thinking";
    content: any;
}

interface MessageBubbleProps {
    role: "user" | "assistant";
    contents: MessageContent[];
    timestamp?: Date;
}

/**
 * Message Bubble Component
 * 
 * Renders chat messages with support for different content types:
 * - Text messages
 * - SQL queries (with syntax highlighting)
 * - Data tables
 * - Charts
 * - Metrics cards
 * - Thinking/loading states
 */
const MessageBubble: React.FC<MessageBubbleProps> = ({ role, contents, timestamp }) => {
    const isUser = role === "user";

    const renderContent = (content: MessageContent, index: number) => {
        switch (content.type) {
            case "text":
                return (
                    <p key={index} className="whitespace-pre-wrap text-gray-800">
                        {content.content}
                    </p>
                );

            case "thinking":
                return (
                    <div key={index} className="flex items-center gap-2 text-gray-600">
                        <div className="flex space-x-1">
                            <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-blue-500" style={{ animationDelay: "0ms" }}></span>
                            <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-blue-500" style={{ animationDelay: "150ms" }}></span>
                            <span className="inline-block h-2 w-2 animate-bounce rounded-full bg-blue-500" style={{ animationDelay: "300ms" }}></span>
                        </div>
                        <span className="text-sm">{content.content?.status || "Thinking..."}</span>
                    </div>
                );

            case "sql":
                return (
                    <div key={index} className="mt-3">
                        <div className="mb-1 flex items-center gap-2 text-xs font-medium text-gray-500">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                            </svg>
                            SQL Query
                            <span className={`rounded-full px-2 py-0.5 text-xs ${content.content?.confidence === "HIGH" ? "bg-green-100 text-green-700" :
                                    content.content?.confidence === "MEDIUM" ? "bg-yellow-100 text-yellow-700" :
                                        "bg-red-100 text-red-700"
                                }`}>
                                {content.content?.confidence || "MEDIUM"} confidence
                            </span>
                        </div>
                        <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-green-400">
                            <code>{content.content?.sql || content.content}</code>
                        </pre>
                        {content.content?.explanation && (
                            <p className="mt-2 text-sm text-gray-600">
                                {content.content.explanation}
                            </p>
                        )}
                    </div>
                );

            case "data":
                return (
                    <div key={index} className="mt-3">
                        <div className="mb-2 flex items-center gap-2 text-sm text-gray-600">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span>Retrieved <strong>{content.content?.row_count || 0}</strong> rows</span>
                            {content.content?.limited && (
                                <span className="text-xs text-amber-600">(limited)</span>
                            )}
                        </div>
                        {content.content?.preview && content.content.preview.length > 0 && (
                            <div className="overflow-x-auto rounded-lg border border-gray-200">
                                <table className="min-w-full text-left text-sm">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            {Object.keys(content.content.preview[0]).map((key) => (
                                                <th key={key} className="px-4 py-2 font-medium text-gray-700">
                                                    {key}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {content.content.preview.slice(0, 5).map((row: any, rowIdx: number) => (
                                            <tr key={rowIdx} className="border-t border-gray-200">
                                                {Object.values(row).map((val: any, colIdx: number) => (
                                                    <td key={colIdx} className="px-4 py-2 text-gray-600">
                                                        {String(val)}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                );

            case "analysis":
                return (
                    <div key={index} className="mt-4 space-y-3">
                        {content.content?.summary && (
                            <div className="rounded-lg bg-blue-50 p-4">
                                <p className="font-medium text-blue-900">{content.content.summary}</p>
                            </div>
                        )}
                        {content.content?.insights && content.content.insights.length > 0 && (
                            <div>
                                <h4 className="mb-2 text-sm font-semibold text-gray-700">Key Insights</h4>
                                <ul className="list-inside list-disc space-y-1 text-gray-600">
                                    {content.content.insights.map((insight: string, idx: number) => (
                                        <li key={idx}>{insight}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {content.content?.recommendations && content.content.recommendations.length > 0 && (
                            <div>
                                <h4 className="mb-2 text-sm font-semibold text-gray-700">💡 Recommendations</h4>
                                <ul className="space-y-2">
                                    {content.content.recommendations.map((rec: string, idx: number) => (
                                        <li key={idx} className="flex items-start gap-2 rounded bg-gray-50 p-2 text-sm text-gray-700">
                                            <span className="text-green-500">→</span>
                                            {rec}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                );

            case "chart":
                return (
                    <div key={index} className="mt-4">
                        {content.content?.chartConfig && (
                            <ChartRenderer config={content.content.chartConfig} />
                        )}
                    </div>
                );

            case "metrics":
                return (
                    <div key={index} className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
                        {content.content?.map((metric: MetricCard, idx: number) => (
                            <div
                                key={idx}
                                className="rounded-lg bg-gradient-to-br from-gray-50 to-white p-4 shadow"
                            >
                                <p className="text-sm text-gray-500">{metric.label}</p>
                                <p className="mt-1 text-2xl font-bold text-gray-900">{metric.value}</p>
                                {metric.trend && (
                                    <p className={`mt-1 text-sm ${metric.trendDirection === "up" ? "text-green-600" :
                                            metric.trendDirection === "down" ? "text-red-600" :
                                                "text-gray-500"
                                        }`}>
                                        {metric.trendDirection === "up" ? "↑" : metric.trendDirection === "down" ? "↓" : "→"} {metric.trend}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                );

            case "error":
                return (
                    <div key={index} className="mt-3 rounded-lg border border-red-200 bg-red-50 p-4">
                        <div className="flex items-center gap-2 text-red-700">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-medium">{content.content?.message || "An error occurred"}</span>
                        </div>
                        {content.content?.details && (
                            <p className="mt-2 text-sm text-red-600">{content.content.details}</p>
                        )}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
            <div
                className={`max-w-[85%] rounded-2xl px-5 py-3 ${isUser
                        ? "rounded-br-md bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        : "rounded-bl-md bg-white shadow-md"
                    }`}
            >
                {!isUser && (
                    <div className="mb-2 flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
                            <span className="text-xs text-white">AI</span>
                        </div>
                        <span className="text-sm font-medium text-gray-700">Analytics Assistant</span>
                    </div>
                )}

                {contents.map((content, index) => renderContent(content, index))}

                {timestamp && (
                    <p className={`mt-2 text-xs ${isUser ? "text-blue-100" : "text-gray-400"}`}>
                        {timestamp.toLocaleTimeString()}
                    </p>
                )}
            </div>
        </div>
    );
};

export default MessageBubble;
