const MessageBallon = ({ message }) => {

    const isbot = message.sender === "bot";

    return (
        <div id="ballon-messagem" className={`max-w-[70%] p-4 rounded-2xl text-white ${isbot ? "self-star bg-gray-900" : "self-end bg-blue-600"}`}>
            <h1>{message.text}</h1>
        </div>
    )
}

export default MessageBallon;