import React from "react";

interface SeparatorProps {
    orientation?: "horizontal" | "vertical";
    fullBleed?: boolean;
    className?: string;
}

const Separator: React.FC<SeparatorProps> = ({
    orientation = "horizontal",
    fullBleed = false,
    className = "",
}) => {
    if (orientation === "vertical") {
        return (
            <div
                className={`
          h-full border-l border-gray-300 dark:border-gray-700
          ${fullBleed ? "-my-4" : "h-full"}
          ${className}
        `}
            />
        );
    }

    // Default: horizontal
    return (
        <div
            className={`
        border-t border-gray-300 dark:border-gray-700
        ${fullBleed ? "-mx-4" : "w-full"}
        ${className}
      `}
        />
    );
};

export default Separator;
