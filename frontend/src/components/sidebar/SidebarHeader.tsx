import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import ThemeToggle from "../ui/TheamToggle";

interface SidebarHeaderProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

const SidebarHeader = ({ isOpen, setIsOpen }: SidebarHeaderProps) => {
    return (
        <div className={`flex ${isOpen ? 'justify-between' : 'justify-center'} cursor-Expand items-center p-2`} >
            <ThemeToggle />
            <button
                onClick={() => setIsOpen(!isOpen)} className="px-1 py-1 mr-1 rounded dark:bg-gray-700 dark:text-white cursor-pointer"

            >
                {isOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
            </button></div >

    )
}

export default SidebarHeader