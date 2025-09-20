import { Send } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const ChatInput = ({ onSend }: { onSend: (text: string) => void }) => {
    const [input, setInput] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const maxHeight = 200; // max height including padding (~3 lines)

    // Auto-grow textarea
    useEffect(() => {
        const el = textareaRef.current;
        if (!el) return;

        el.style.height = "auto"; // reset
        el.style.height = Math.min(el.scrollHeight, maxHeight) + "px";
    }, [input]);

    const handleSend = () => {
        if (!input.trim()) return;
        onSend(input);
        setInput("");
    };

    return (
        <div className="flex justify-center p-6">
            <div className="w-full max-w-2xl relative flex items-end">
                <textarea
                    ref={textareaRef}
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                    placeholder="Ask anything..."
                    className="w-full resize-none overflow-y-auto rounded-4xl border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-black dark:text-white px-6 py-4 pr-12 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    style={{ lineHeight: "1.5rem" }}
                />

                <button
                    onClick={handleSend}
                    className="absolute right-3 bottom-4 text-sky-400 hover:text-sky-700 cursor-pointer"
                >
                    <Send size={22} />
                </button>
            </div>
        </div>
    );
};

export default ChatInput;
