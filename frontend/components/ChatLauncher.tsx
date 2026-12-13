"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ChatButton } from "@/components/ChatButton";

// The chat panel is only downloaded once a visitor opens it
const ChatWidget = dynamic(() => import("@/components/ChatWidget").then((m) => m.ChatWidget), {
    ssr: false,
    loading: () => (
        <div className="fixed bottom-6 right-6 z-50">
            <ChatButton />
        </div>
    ),
});

export function ChatLauncher() {
    const [isRequested, setIsRequested] = useState(false);

    if (isRequested) return <ChatWidget initialOpen />;

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <ChatButton onClick={() => setIsRequested(true)} />
        </div>
    );
}
