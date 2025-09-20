export type Role = "user" | "assistant";

export interface Message {
    id: string;
    role: "user" | "assistant" | "system";
    content: string;
    createdAt: number;
}


export interface Chat {
    id: string;
    title: string;
    messages: Message[];
    createdAt?: number;
}
