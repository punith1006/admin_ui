"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import MessageBubble from "@/components/AnalyticsAgent/MessageBubble";
import { useSSEChat } from "@/hooks/useSSEChat";

// Suggested queries for quick start
const SUGGESTED_QUERIES = [
    "How many courses do we have?",
    "Show me enrollment trends for the last 6 months",
    "What are the top 5 courses by enrollment?",
    "List all active partners",
    "Show course category distribution",
    "How many students registered this month?",
];

/**
 * Analytics Chat Page
 * 
 * Full-screen chat interface for the LMS Analytics Agent.
 * Features:
 * - Real-time SSE streaming responses
 * - Dynamic chart rendering
 * - SQL query visualization
 * - Insights and recommendations display
 */
export default function AnalyticsChatPage() {
    const router = useRouter();
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const { messages, isLoading, error, sendMessage, clearMessages } = useSSEChat();

    // Auto-scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // Focus input on mount
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim() || isLoading) return;

        const query = inputValue;
        setInputValue("");
        await sendMessage(query);
    };

    const handleSuggestedQuery = (query: string) => {
        setInputValue(query);
        inputRef.current?.focus();
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <div className="flex h-screen flex-col bg-gradient-to-br from-slate-50 to-slate-100">
            {/* Header */}
            <header className="border-b border-gray-200 bg-white px-4 py-3 shadow-sm">
                <div className="mx-auto flex max-w-6xl items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleBack}
                            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100"
                        >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600">
                                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-lg font-semibold text-gray-900">Analytics Assistant</h1>
                                <p className="text-xs text-gray-500">AI-powered LMS data insights</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {messages.length > 0 && (
                            <button
                                onClick={clearMessages}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 transition-colors hover:bg-gray-50"
                            >
                                Clear Chat
                            </button>
                        )}
                        <div className="flex h-3 w-3 items-center justify-center">
                            <span className="absolute h-3 w-3 animate-ping rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative h-2 w-2 rounded-full bg-green-500"></span>
                        </div>
                        <span className="text-xs text-gray-500">Online</span>
                    </div>
                </div>
            </header>

            {/* Chat Messages Area */}
            <main className="flex-1 overflow-y-auto px-4 py-6">
                <div className="mx-auto max-w-4xl">
                    {/* Welcome message if no messages */}
                    {messages.length === 0 && (
                        <div className="mb-8 text-center">
                            <div className="mb-6 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 p-4">
                                <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h2 className="mb-2 text-2xl font-bold text-gray-900">
                                Hello! I'm your Analytics Assistant
                            </h2>
                            <p className="mb-8 text-gray-600">
                                Ask me anything about your LMS data. I can analyze enrollments, courses,
                                students, and more — with beautiful visualizations.
                            </p>

                            {/* Suggested Queries */}
                            <div className="mx-auto max-w-2xl">
                                <p className="mb-4 text-sm font-medium text-gray-500">Try asking:</p>
                                <div className="flex flex-wrap justify-center gap-2">
                                    {SUGGESTED_QUERIES.map((query, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleSuggestedQuery(query)}
                                            className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 transition-all hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600"
                                        >
                                            {query}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Messages */}
                    {messages.map((message) => (
                        <MessageBubble
                            key={message.id}
                            role={message.role}
                            contents={message.contents}
                            timestamp={message.timestamp}
                        />
                    ))}

                    {/* Scroll anchor */}
                    <div ref={messagesEndRef} />
                </div>
            </main>

            {/* Input Area */}
            <footer className="border-t border-gray-200 bg-white px-4 py-4">
                <div className="mx-auto max-w-4xl">
                    <form onSubmit={handleSubmit} className="flex items-center gap-3">
                        <div className="relative flex-1">
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Ask about your LMS data..."
                                disabled={isLoading}
                                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-5 py-3 pr-12 text-gray-900 placeholder-gray-500 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:opacity-50"
                            />
                            {isLoading && (
                                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                    <svg className="h-5 w-5 animate-spin text-blue-600" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                </div>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={!inputValue.trim() || isLoading}
                            className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md transition-all hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50"
                        >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>

                    {error && (
                        <p className="mt-2 text-center text-sm text-red-500">{error}</p>
                    )}

                    <p className="mt-2 text-center text-xs text-gray-400">
                        Analytics Agent uses AI to analyze your data. Results may vary.
                    </p>
                </div>
            </footer>
        </div>
    );
}
