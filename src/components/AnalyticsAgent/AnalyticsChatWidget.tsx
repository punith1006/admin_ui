"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Floating Analytics Chat Widget
 * 
 * A circular button that floats in the bottom-right corner of the screen.
 * Clicking it navigates to the full-screen analytics chat page.
 */
const AnalyticsChatWidget: React.FC = () => {
    const router = useRouter();
    const [isHovered, setIsHovered] = useState(false);

    const handleClick = () => {
        router.push("/analytics-chat");
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Tooltip */}
            {isHovered && (
                <div className="absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-lg bg-gray-900 px-4 py-2 text-sm text-white shadow-lg">
                    <span>📊 Analytics Assistant</span>
                    <div className="absolute -bottom-1 right-4 h-2 w-2 rotate-45 bg-gray-900"></div>
                </div>
            )}

            {/* Main Button */}
            <button
                onClick={handleClick}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300"
                aria-label="Open Analytics Assistant"
            >
                {/* Pulse animation ring */}
                <span className="absolute inset-0 animate-ping rounded-full bg-blue-400 opacity-30"></span>

                {/* Icon */}
                <svg
                    className="h-7 w-7 text-white transition-transform duration-300 group-hover:rotate-12"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                </svg>
            </button>
        </div>
    );
};

export default AnalyticsChatWidget;
