import { Trash2 } from "lucide-react";
import type { Chat } from "../../types/chat";
import Separator from "../ui/Separator";
import SidebarHeader from "./SidebarHeader";


interface Props {
    chats: Chat[];
    activeChatId: string | null;
    onSelectChat: (id: string) => void;
    onNewChat: () => void;
    onDeleteChat: (id: string) => void;
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<Props> = ({
    chats,
    activeChatId,
    onSelectChat,
    onNewChat,
    onDeleteChat,
    isOpen,
    setIsOpen, }) => {
    return (
        <div
            className={` h-screen transition-all duration-500 ${isOpen ? "grid-cols-[250px_1fr]" : "grid-cols-[60px_1fr]"
                } p-2`}
            style={{
                overflow: 'hidden',
                transition: 'width 0.2s',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <SidebarHeader isOpen={isOpen} setIsOpen={setIsOpen} />
            <Separator fullBleed={true} className="mt-2" />
            {/* Sidebar content here, can be hidden or shown based on isOpen */}
            {/* <div style={{ display: isOpen ? 'block' : 'none', padding: 16 }}> */}
            {/* Example content */}
            <div className="px-3">
                <button
                    onClick={onNewChat}
                    className={`w-full text-sm font-medium rounded-md px-3 py-2 mb-3 ${isOpen ? "bg-green-500 text-white" : "bg-transparent text-gray-600"
                        }`}
                    title="New chat"
                >
                    {isOpen ? "+ New chat" : "+"}
                </button>
            </div>

            <ul className="px-2 py-2 flex-1 overflow-y-auto space-y-1">
                {chats?.length === 0 && (
                    <li className="text-sm text-gray-500 px-3 py-2">
                        {isOpen ? "No chats yet" : "No chats"}
                    </li>
                )}

                {chats?.map((c) => (
                    <li
                        key={c.id}
                        className={`flex items-center justify-between rounded-md cursor-pointer px-3 py-2 hover:bg-gray-100 dark:hover:bg-zinc-800 ${c.id === activeChatId ? "bg-green-500 text-white" : ""
                            }`}
                        onClick={() => onSelectChat(c.id)}
                        title={isOpen ? c.title : c.title}
                    >
                        <div className="truncate text-sm">
                            {isOpen ? c.title : c.title.split(" ").slice(0, 1).join(" ")}
                        </div>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDeleteChat(c.id);
                            }}
                            className={`p-1 rounded ${c.id === activeChatId ? "text-white" : "text-gray-500"}`}
                            title="Delete chat"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </li>
                ))}
            </ul>
            {/* </div>  */}
        </div>
    );
};

export default Sidebar;