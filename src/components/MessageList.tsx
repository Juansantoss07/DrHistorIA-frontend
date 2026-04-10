import { useEffect, useRef } from "react";
import MessageBallon from "./MessageBallon";

const MessageList = ({ messages, loading }) => {

    const messageRef = useRef(null);
    const scrollBottom = () => {
        if (messageRef.current) {
            messageRef.current.scrollIntoView({ behavior: "smooth" });
        }
    };

    useEffect(() => {
        scrollBottom();
    }, [messages]);
    return (

        <div className="mx-auto my-2 max-w-xl p-8 flex flex-col gap-5 bg-black/30 backdrop-blur-md border border-white/35 rounded-2xl h-[500px] overflow-x-hidden overflow-y-auto [&::-webkit-scrollbar]:w-2
    [&::-webkit-scrollbar-track]:bg-transparent
    [&::-webkit-scrollbar-thumb]:bg-blue-900
    [&::-webkit-scrollbar-thumb]:rounded-full
    hover:[&::-webkit-scrollbar-thumb]:bg-gray-900">

            {messages.map((message) => (
                <MessageBallon key={message.id} message={message} />
            ))}


            <div id="loading" className={`flex gap-2 bg p-4 rounded-2xl bg-gray-900 self-start text-white ${loading ? "opacity-100" : "opacity-0"}`}>
                <div className="animate-bounce">.</div>
                <div className="animate-bounce">.</div>
                <div className="animate-bounce">.</div>
            </div>

            <div ref={messageRef}></div>
        </div>
    )
}

export default MessageList;