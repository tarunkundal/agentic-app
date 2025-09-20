import { useRef, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Separator from "../ui/Separator";
import ChatInput from "./ChatInput";
import { startGeminiChat } from "../../lib/gemini";
import type { Chat, Message } from "../../types/chat";
import { fetchSnippets } from "../../lib/rag";

interface MainProps {
    chat: Chat | null;
    onAddMessage: (chatId: string, message: Message) => void;
    onUpdateAssistantMessage: (chatId: string, content: string) => void;
}

const Main: React.FC<MainProps> = ({ chat, onAddMessage, onUpdateAssistantMessage }) => {
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Persistent Gemini session
    const chatSession = useRef(startGeminiChat());

    // Auto-scroll when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chat?.messages]);

    // Determine if the query needs real-time info
    const needsRealtime = (text: string) => {
        const keywords = ["weather", "stock", "news", "live", "current"];
        return keywords.some((kw) => text.toLowerCase().includes(kw));
    };

    // Send message handler
    const handleSend = async (text: string) => {
        if (!chat || !text.trim()) return;

        // 1️⃣ Add user message
        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: "user",
            content: text,
            createdAt: Date.now(),
        };
        onAddMessage(chat.id, userMessage);

        // 2️⃣ Add assistant placeholder
        const placeholderId = crypto.randomUUID();
        onAddMessage(chat.id, {
            id: placeholderId,
            role: "assistant",
            content: "",
            createdAt: Date.now(),
        });

        setIsTyping(true);

        try {
            let prompt = text;
            // 3️⃣ If needed, fetch real-time snippets and augment the prompt

            if (needsRealtime(text)) {
                const snippets = await fetchSnippets(text); // RAG search
                const context = snippets.join("\n\n");
                prompt = `Answer using the following real-time context:\n${context}\n\nQuestion: ${text}`;
            }
            const result = await chatSession.current.sendMessageStream(prompt);
            let reply = "";

            for await (const chunk of result.stream) {
                reply += chunk.text();
                onUpdateAssistantMessage(chat.id, reply);
            }
        } catch (err) {
            console.error("Gemini API Error:", err);
            onUpdateAssistantMessage(chat.id, "⚠️ Error while generating reply.");
        } finally {
            setIsTyping(false);
        }
    };

    if (!chat) {
        return (
            <div className="flex-1 flex items-center justify-center text-gray-400 dark:text-gray-500">
                Start a chat from sidebar
            </div>
        );
    }

    return (
        <div className="flex flex-col h-screen bg-white dark:bg-gray-900">
            {/* Messages */}
            <div className="flex-1 flex flex-col p-4 overflow-y-auto">
                {chat.messages.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center text-3xl text-gray-400 dark:text-gray-500">
                        Hello 👋 Ask me anything!
                    </div>
                ) : (
                    <>
                        {chat.messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`my-2 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`px-4 py-2 rounded-lg max-w-[70%] break-words ${msg.role === "user"
                                        ? "bg-green-500 text-white"
                                        : "bg-gray-200 dark:bg-gray-700 dark:text-white"
                                        }`}
                                >
                                    {/* {msg.content} */}
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                                </div>
                            </div>
                        ))}

                        {/* Typing indicator */}
                        {isTyping && (
                            <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400 px-3 py-2">
                                <span className="w-2 h-2 bg-current rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                <span className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:0.4s]"></span>
                            </div>
                        )}
                    </>
                )}
                <div ref={messagesEndRef} />
            </div>

            <Separator />

            {/* Chat Input */}
            <ChatInput onSend={handleSend} />
        </div>
    );
};

export default Main;
