import { useState } from "react";

const FormChat = ({ onSendMessage, disabled }) => {

    const [message, setMessages] = useState("");

    const handleSubmit = (event: React.SubmitEvent) => {
        event.preventDefault();

        onSendMessage(message);
        setMessages("");
    };

    return (
        <div className="mx-auto max-w-xl p-8 flex flex-col justify-center bg-black/30 backdrop-blur-md border border-white/35 rounded-2xl h-1/10">

            <form onSubmit={handleSubmit} className="flex flex-row justify-between">


                <input
                    type="text"
                    placeholder="O que deseja aprender hoje?"
                    value={message}
                    onChange={(e) => setMessages(e.target.value)}
                    className="w-[90%] outline-0 border border-white rounded-2xl py-2 px-4 text-white focus:border-black focus:border-2" />

                <button type="submit" disabled={disabled} className="w-[10%] bg-transparent rounded-2xl ml-2 cursor-pointer text-white border border-white hover:bg-black hover:border-black transition-all hover:transition-all duration-200 ease-in-out disabled:cursor-not-allowed disabled:bg-black disabled:text-black">➤</button>
            </form>
        </div >
    )
}

export default FormChat;