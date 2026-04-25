/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import { v4 as uuid } from "uuid";
import { UserPrompt } from "@/app/types";
import DisplayMessage from "./DisplayMessage";
import TextArea from "./TextArea";

const AgentUI = () => {
    const [searchText, setSearchText] = useState("");
    const [debouncedText, setDebouncedText] = useState<string>("");
    const [messages, setMessage] = useState<UserPrompt[]>([]);

    const request = async (prompt: string) => {
        setSearchText("");

        try {
            setMessage((prev) => [
                ...prev,
                {
                    id: uuid(),
                    role: "user",
                    message: prompt,
                    type: "message",
                    reasoning: "",
                    status: "initializing",
                },
            ]);
            const res = await fetch("http://localhost:8000/request", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ request: prompt, stop: false }),
            });

            const reader = res.body?.getReader();
            const decoder = new TextDecoder("utf-8");

            const aiUUID = uuid();
            setMessage((prev) => [
                ...prev,
                {
                    id: aiUUID,
                    role: "assistant",
                    reasoning: "",
                    message: "loading",
                    status: "initializing",
                    type: "message",
                },
            ]);
            let result = "";
            let buffer = "";
            let reasoning = "";

            while (true) {
                if (!reader) return;
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });

                const parts = buffer.split("\n");
                buffer = parts.pop() || "";

                for (const part of parts) {
                    if (!part.trim()) continue;

                    const parsed = JSON.parse(part);

                    if (parsed.message) {
                        result += parsed.message;
                    }
                    if (parsed.reasoning) {
                        reasoning += parsed.reasoning;
                    }

                    setMessage((prev) =>
                        prev.map((msg) =>
                            msg.id === aiUUID
                                ? {
                                      ...msg,
                                      message: result,
                                      reasoning: reasoning,
                                      content: parsed.content,
                                      toolName: parsed.t_name,
                                      type: parsed.type,
                                      status: parsed.status,
                                  }
                                : msg,
                        ),
                    );
                }
            }
        } catch (e) {
            console.log(`errors,${e}`);
            const newMessage = {
                id: uuid(),
                role: "assistant",
                message:
                    e instanceof Error ? e.message : "something wrong here!",
                type: "error",
                status: "initializing",
            } as UserPrompt;
            setMessage((prev) => [...prev, newMessage]);
        }
    };

    // const stop = async () => {
    //     const res = await fetch("http://localhost:8000/request", {
    //         method: "POST",
    //         headers: {
    //             "Content-Type": "application/json",
    //         },
    //         body: JSON.stringify({ stop: true }),
    //     });
    // };

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedText(searchText);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchText]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onloadend = async () => {
            console.log(`reader ${reader.result?.toString().split(",")[1]}`);
            const base64 = reader.result?.toString().split(",")[1]; // remove prefix

            await fetch("http://localhost:8000/vision", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    image: base64,
                    prompt: "Extract form data from this image",
                }),
            });
        };

        reader.readAsDataURL(file);
    };

    console.log(`messages : ${JSON.stringify(messages)}`);
    return (
        <div className="flex flex-col justify-between w-full sm:w-full md:w-1/2 mx-auto custom-scrollbar h-[800px]">
            <DisplayMessage messages={messages} />
            <div className="flex flex-col p-5 sticky bottom-0">
                <input
                    type="file"
                    placeholder="update image"
                    title="update image"
                    onChange={(e) => handleImageUpload(e)}
                ></input>
                <TextArea
                    searchText={searchText}
                    handleClick={(search) => request(search)}
                    setSearchText={setSearchText}
                />
            </div>
        </div>
    );
};

export default AgentUI;
