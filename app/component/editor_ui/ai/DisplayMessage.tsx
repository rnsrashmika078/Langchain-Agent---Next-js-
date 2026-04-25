import React, { memo, useState } from "react";
import ReactMarkdown from "react-markdown";
import SyntaxHighlighter from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import GenerativeComponent from "../../generative_component/GenerativeComponent";
import { toolCall } from "@/app/helper";
import { UserPrompt } from "@/app/types";
import remarkGfm from "remark-gfm";
import { IoIosArrowDropdown } from "react-icons/io";
import { GiAbstract021 } from "react-icons/gi";

const DisplayMessage = memo(({ messages }: { messages: UserPrompt[] }) => {
    const [hide, setHide] = useState<boolean>(false);

    return (
        <div className="flex flex-col custom-scrollbar  p-10  ">
            {messages?.map((msg) => (
                <div
                    key={msg.id}
                    className={`flex flex-col  w-full p-2 ${
                        msg.role === "user"
                            ? "items-end w-[20px] "
                            : "justify-start"
                    }`}
                >
                    {msg.role === "assistant" && msg.status !== "finished" && (
                        <div className="flex gap-2 items-center">
                            <GiAbstract021
                                size={20}
                                className="animate-spin text-white"
                            />
                            {toolCall(msg.status)}
                        </div>
                    )}
                    {msg.reasoning && msg.role === "assistant" && (
                        // toolName={msg.toolName ?? ""}
                        <div
                            className={`transition-all italic ${hide ? "h-[30px]" : "h-full"} text-xs text-gray-500 mt-3 mb-5 ml-5 border-l p-2 rounded-md bg-gray-900`}
                        >
                            <div className="flex   gap-2 items-center font-bold mb-2 cursor-pointer">
                                {"Thought"}
                                <IoIosArrowDropdown
                                    className={`${hide ? "rotate-180" : "rotate-0"} transition-all`}
                                    size={15}
                                    onClick={() => setHide((prev) => !prev)}
                                />
                            </div>
                            <div
                                className={`transition-all ${hide ? "hidden" : "block"}`}
                            >
                                <ReactMarkdown>{msg.reasoning}</ReactMarkdown>
                            </div>
                        </div>
                    )}
                    {/* {msg.content && msg.role === "assistant" && <Assistant />} */}
                    {msg.content && msg.role === "assistant" && (
                        <GenerativeComponent
                            content={msg.content[0][0]}
                            toolName={msg.toolName ?? ""}
                        />
                    )}
                    {msg.type === "error" && <div>{msg.message}</div>}

                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            h1: ({ children, ...props }) => (
                                <h1
                                    className="text-red-500 text-2xl  font-bold"
                                    {...props}
                                >
                                    {children}
                                </h1>
                            ),
                            h2: ({ children, ...props }) => (
                                <h2
                                    className=" text-xl text-red-500 font-semibold "
                                    {...props}
                                >
                                    {children}
                                </h2>
                            ),
                            h3: ({ children, ...props }) => (
                                <h3
                                    className=" text-xl text-red-500 font-semibold "
                                    {...props}
                                >
                                    {children}
                                </h3>
                            ),
                            h4: ({ children, ...props }) => (
                                <h4
                                    className=" text-xl text-red-500 font-semibold "
                                    {...props}
                                >
                                    {children}
                                </h4>
                            ),
                            h5: ({ children, ...props }) => (
                                <h5
                                    className=" text-xl text-red-500 font-semibold "
                                    {...props}
                                >
                                    {children}
                                </h5>
                            ),
                            h6: ({ children, ...props }) => (
                                <h6
                                    className=" text-xl text-red-500 font-semibold "
                                    {...props}
                                >
                                    {children}
                                </h6>
                            ),
                            p: ({ children, ...props }) => (
                                <p className="text-white mt-3 mb-1" {...props}>
                                    {children}
                                </p>
                            ),
                            strong: ({ children }) => (
                                <strong className="text-yellow-500  mt-3 mb-1">
                                    {children}
                                </strong>
                            ),
                            em: ({ children }) => (
                                <em className="text-red-500">{children}</em>
                            ),
                            span: ({ children }) => (
                                <span className="text-red-500">{children}</span>
                            ),
                            ul: ({ children, ...props }) => (
                                <ul
                                    className="list-disc ml-10 text-white"
                                    {...props}
                                >
                                    {children}
                                </ul>
                            ),
                            ol: ({ children, ...props }) => (
                                <ol
                                    className="text-white list-decimal "
                                    {...props}
                                >
                                    {children}
                                </ol>
                            ),
                            li: ({ children, ...props }) => (
                                <li className="text-white " {...props}>
                                    {children}
                                </li>
                            ),
                            code({ className, children }) {
                                const match = /language-(\w+)/.exec(
                                    className || "",
                                );

                                if (match) {
                                    return (
                                        <SyntaxHighlighter
                                            style={vscDarkPlus}
                                            language={match[1]}
                                            PreTag="div"
                                        >
                                            {String(children).replace(
                                                /\n$/,
                                                "",
                                            )}
                                        </SyntaxHighlighter>
                                    );
                                }
                                return (
                                    <code className=" rounded">{children}</code>
                                );
                            },
                        }}
                    >
                        {msg.message.startsWith("loading") ? "" : msg.message}
                    </ReactMarkdown>
                </div>
            ))}
        </div>
    );
});

DisplayMessage.displayName = "DisplayMessage";

export default DisplayMessage;
