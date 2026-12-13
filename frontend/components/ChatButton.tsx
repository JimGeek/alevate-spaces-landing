import { MessageCircle } from "lucide-react";

export function ChatButton({ onClick }: { onClick?: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label="Open chat"
            className="flex items-center justify-center rounded-full w-14 h-14 shadow-xl bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105"
        >
            <MessageCircle className="w-8 h-8 text-primary-foreground" />
        </button>
    );
}
