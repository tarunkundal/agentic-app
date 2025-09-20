import React from "react";
import Sidebar from "./components/sidebar/Sidebar";
import Main from "./components/main/Main";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Chat, Message } from "./types/chat";

const App: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(true);

  const [chats, setChats] = useLocalStorage<Chat[]>("chats", []);
  const [activeChatId, setActiveChatId] = useLocalStorage<string | null>("activeChatId", null);

  const createChat = () => {
    const id = crypto.randomUUID();
    const newChat: Chat = {
      id,
      title: "New chat",
      messages: [],
      createdAt: Date.now(),
    };
    setChats((prev) => [...prev, newChat]);
    setActiveChatId(id);
  };

  const deleteChat = (id: string) => {
    setChats((prev) => prev.filter((c) => c.id !== id));
    if (activeChatId === id) {
      setActiveChatId(null);
    }
  };

  const addMessage = (chatId: string, message: Message) => {
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, messages: [...c.messages, message] } : c))
    );
    // update title from first user message if title is "New chat"
    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== chatId) return c;
        if (c.title !== "New chat") return c;
        const firstUser = c.messages.find((m) => m.role === "user") || message.role === "user" ? message : undefined;
        if (!firstUser) return c;
        return { ...c, title: firstUser.content.slice(0, 30) + (firstUser.content.length > 30 ? "..." : "") };
      })
    );
  };

  // helper for streaming updates (replace last assistant message if we used placeholder)
  const updateAssistantMessage = (chatId: string, content: string) => {
    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== chatId) return c;
        // if last message is assistant with empty or partial content, replace it
        const msgs = [...c.messages];
        const last = msgs[msgs.length - 1];
        if (last && last.role === "assistant") {
          msgs[msgs.length - 1] = { ...last, content };
        } else {
          msgs.push({ id: crypto.randomUUID(), role: "assistant", content, createdAt: Date.now() });
        }
        return { ...c, messages: msgs };
      })
    );
  };

  const activeChat = chats.find((c) => c.id === activeChatId) ?? null;

  return (
    <div className="flex h-screen">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={setActiveChatId}
        onNewChat={createChat}
        onDeleteChat={deleteChat}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
      <div className="flex-1">
        <Main chat={activeChat} onAddMessage={addMessage} onUpdateAssistantMessage={updateAssistantMessage} />
      </div>
    </div>
  );
};

export default App;
