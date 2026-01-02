"use client";

import React, { useState, useRef, useEffect } from "react";
import MessageBubble from "../Analytics/MessageBubble";
import { useAnalyticsChat } from "../../hooks/useAnalyticsChat";

// Suggested queries for quick start
const SUGGESTED_QUERIES = [
    { icon: "📊", text: "How many courses do we have?" },
    { icon: "📈", text: "Show me enrollment trends over time" },
    { icon: "🏆", text: "What are the top 5 courses by enrollment?" },
    { icon: "👥", text: "List all active partners" },
    { icon: "📁", text: "Show course category distribution" },
    { icon: "🆕", text: "How many students registered this month?" },
    { icon: "📅", text: "Show me the schedule for upcoming courses" },
    { icon: "💼", text: "What is the total revenue from enrollments?" },
];

const ANALYTICS_API_URL = process.env.NEXT_PUBLIC_ANALYTICS_API_URL || "http://localhost:8001";

const Dashboard: React.FC = () => {
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [backendStatus, setBackendStatus] = useState<"checking" | "online" | "offline">("checking");

    const { messages, isLoading, sendMessage, clearMessages } = useAnalyticsChat();

    // Check backend status on mount
    useEffect(() => {
        const checkBackend = async () => {
            try {
                const res = await fetch(`${ANALYTICS_API_URL}/health`);
                if (res.ok) {
                    setBackendStatus("online");
                } else {
                    setBackendStatus("offline");
                }
            } catch {
                setBackendStatus("offline");
            }
        };
        checkBackend();
        const interval = setInterval(checkBackend, 10000);
        return () => clearInterval(interval);
    }, []);

    // Auto-scroll to bottom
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

    return (
        <div
            className="flex flex-col overflow-hidden"
            style={{
                height: 'calc(100vh - 80px)',
                background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)'
            }}
        >
            {/* Compact Header Bar */}
            <div
                className="flex items-center justify-between px-6 py-4 shrink-0"
                style={{
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(12px)',
                    borderBottom: '1px solid rgba(226, 232, 240, 0.5)'
                }}
            >
                <div className="flex items-center gap-3">
                    <div
                        className="flex items-center justify-center w-10 h-10 rounded-xl"
                        style={{
                            background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                            boxShadow: '0 4px 14px -2px rgba(37, 99, 235, 0.4)'
                        }}
                    >
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                    </div>
                    <div>
                        <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#111827' }}>LMS Analytics Agent</h1>
                        <p style={{ fontSize: '12px', color: '#6b7280' }}>AI-powered Data Scientist</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {messages.length > 0 && (
                        <button
                            onClick={clearMessages}
                            style={{
                                padding: '6px 12px',
                                fontSize: '14px',
                                fontWeight: 500,
                                color: '#4b5563',
                                background: '#ffffff',
                                border: '1px solid #d1d5db',
                                borderRadius: '8px',
                                cursor: 'pointer'
                            }}
                        >
                            Clear Chat
                        </button>
                    )}
                    <div className="flex items-center gap-2">
                        <div className="relative flex" style={{ width: '10px', height: '10px' }}>
                            {backendStatus === "online" && (
                                <>
                                    <span
                                        className="absolute inline-flex w-full h-full rounded-full animate-ping"
                                        style={{ background: '#4ade80', opacity: 0.75 }}
                                    />
                                    <span
                                        className="relative inline-flex w-full h-full rounded-full"
                                        style={{ background: '#22c55e' }}
                                    />
                                </>
                            )}
                            {backendStatus === "offline" && (
                                <span className="relative inline-flex w-full h-full rounded-full" style={{ background: '#ef4444' }} />
                            )}
                            {backendStatus === "checking" && (
                                <span className="relative inline-flex w-full h-full rounded-full animate-pulse" style={{ background: '#eab308' }} />
                            )}
                        </div>
                        <span style={{
                            fontSize: '12px',
                            fontWeight: 500,
                            color: backendStatus === "online" ? '#16a34a' : backendStatus === "offline" ? '#dc2626' : '#ca8a04'
                        }}>
                            {backendStatus === "online" ? "Connected" : backendStatus === "offline" ? "Offline" : "Checking"}
                        </span>
                    </div>
                </div>
            </div>

            {/* Chat Area - Scrollable */}
            <div className="flex-1 overflow-y-auto px-4 py-6">
                <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
                    {/* Welcome Screen */}
                    {messages.length === 0 && (
                        <div className="text-center py-8">
                            <div
                                className="inline-flex items-center justify-center p-5 mb-6 rounded-2xl"
                                style={{
                                    background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #db2777 100%)',
                                    boxShadow: '0 20px 40px -10px rgba(124, 58, 237, 0.35)'
                                }}
                            >
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h2 style={{ marginBottom: '8px', fontSize: '24px', fontWeight: 700, color: '#111827' }}>
                                Hello! I&apos;m your{' '}
                                <span style={{
                                    background: 'linear-gradient(90deg, #2563eb 0%, #7c3aed 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent'
                                }}>
                                    Analytics Agent
                                </span>
                            </h2>
                            <p style={{ maxWidth: '36rem', margin: '0 auto 32px', color: '#4b5563', fontSize: '16px' }}>
                                Ask me anything about your LMS data. I can analyze enrollments, courses, students, and more—with beautiful visualizations.
                            </p>

                            {backendStatus === "offline" && (
                                <div
                                    style={{
                                        maxWidth: '32rem',
                                        margin: '0 auto 24px',
                                        padding: '16px',
                                        textAlign: 'left',
                                        background: '#fef2f2',
                                        border: '1px solid #fecaca',
                                        borderRadius: '12px'
                                    }}
                                >
                                    <div className="flex items-start gap-3">
                                        <div
                                            className="flex items-center justify-center shrink-0"
                                            style={{ width: '32px', height: '32px', background: '#fee2e2', borderRadius: '50%' }}
                                        >
                                            <svg className="w-4 h-4" style={{ color: '#dc2626' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: 600, color: '#b91c1c' }}>Backend Not Connected</p>
                                            <p style={{ fontSize: '14px', color: '#dc2626' }}>
                                                Start the Python backend: <code style={{ padding: '2px 6px', background: '#fee2e2', borderRadius: '4px', fontFamily: 'monospace', fontSize: '12px' }}>python main.py</code>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Suggested Queries - 2 column grid */}
                            <div style={{ maxWidth: '40rem', margin: '0 auto' }}>
                                <p style={{ marginBottom: '12px', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#6b7280' }}>Try asking</p>
                                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                    {SUGGESTED_QUERIES.map((query, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleSuggestedQuery(query.text)}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                padding: '12px 16px',
                                                textAlign: 'left',
                                                color: '#374151',
                                                background: '#ffffff',
                                                border: '1px solid #e5e7eb',
                                                borderRadius: '12px',
                                                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                                                cursor: 'pointer',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseOver={(e) => {
                                                e.currentTarget.style.borderColor = '#93c5fd';
                                                e.currentTarget.style.background = '#eff6ff';
                                                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                                            }}
                                            onMouseOut={(e) => {
                                                e.currentTarget.style.borderColor = '#e5e7eb';
                                                e.currentTarget.style.background = '#ffffff';
                                                e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
                                            }}
                                        >
                                            <span style={{ fontSize: '18px' }}>{query.icon}</span>
                                            <span style={{ fontSize: '14px', fontWeight: 500 }}>{query.text}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Messages */}
                    {messages.map((message) => (
                        <MessageBubble key={message.id} role={message.role} contents={message.contents} timestamp={message.timestamp} />
                    ))}

                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area - Fixed at bottom */}
            <div
                className="px-4 py-4 shrink-0"
                style={{
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(12px)',
                    borderTop: '1px solid rgba(226, 232, 240, 0.5)'
                }}
            >
                <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
                    <form onSubmit={handleSubmit} className="flex items-center gap-3">
                        <div className="relative flex-1">
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Ask about your LMS data..."
                                disabled={isLoading || backendStatus === "offline"}
                                style={{
                                    width: '100%',
                                    padding: '14px 48px 14px 20px',
                                    fontSize: '15px',
                                    color: '#111827',
                                    background: '#f9fafb',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '12px',
                                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                                    outline: 'none',
                                    opacity: (isLoading || backendStatus === "offline") ? 0.5 : 1
                                }}
                                onFocus={(e) => {
                                    e.currentTarget.style.borderColor = '#3b82f6';
                                    e.currentTarget.style.background = '#ffffff';
                                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.currentTarget.style.borderColor = '#d1d5db';
                                    e.currentTarget.style.background = '#f9fafb';
                                    e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
                                }}
                            />
                            {isLoading && (
                                <div className="absolute -translate-y-1/2 right-4 top-1/2">
                                    <svg className="w-5 h-5 animate-spin" style={{ color: '#2563eb' }} fill="none" viewBox="0 0 24 24">
                                        <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                </div>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={!inputValue.trim() || isLoading || backendStatus === "offline"}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '48px',
                                height: '48px',
                                color: '#ffffff',
                                background: 'linear-gradient(90deg, #2563eb 0%, #7c3aed 100%)',
                                borderRadius: '12px',
                                border: 'none',
                                boxShadow: '0 4px 14px -2px rgba(37, 99, 235, 0.4)',
                                cursor: (!inputValue.trim() || isLoading || backendStatus === "offline") ? 'not-allowed' : 'pointer',
                                opacity: (!inputValue.trim() || isLoading || backendStatus === "offline") ? 0.5 : 1,
                                transition: 'all 0.2s'
                            }}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>
                    <p style={{ marginTop: '8px', textAlign: 'center', fontSize: '12px', color: '#9ca3af' }}>
                        Analytics Agent uses OpenAI GPT-4o to analyze your data.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
