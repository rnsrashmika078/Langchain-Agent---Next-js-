/* eslint-disable @typescript-eslint/no-explicit-any */
export type UserPrompt = {
    id: string;
    role: "assistant" | "user";
    message: string;
    type: "tool" | "message" | "status" | "error";
    content?: any[];
    reasoning?: string;
    output_message?: string;
    toolName?: string;
    status:
        | "initializing"
        | "calling_tool"
        | "reasoning"
        | "responding"
        | "replying"
        | "finished";
};
