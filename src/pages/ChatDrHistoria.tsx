import { useState } from "react";
import Heading from "../components/Heading";
import MessageList from "../components/MessageList";
import { api } from "../services/api";
import FormChat from "../components/FormChat";
import backgroundPath from "../assets/images/background.jpg";

const ChatDrHistoria = () => {

    const [loading, setLoading] = useState(false);

    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Olá! Sou Cronos, seu professor de história. Como posso ajudar você hoje?",
            sender: "bot",
        }
    ]);

    const onSendMessage = async (message: string) => {

        const newMessageUser = {
            id: Date.now(),
            text: message,
            sender: "user"
        };

        setMessages((prev) => [...prev, newMessageUser]);
        setLoading(true);

        try {
            const response = await api(message);
            const newMessageBot = {
                id: Date.now(),
                text: response,
                sender: "bot"
            };

            setMessages((prev) => [...prev, newMessageBot]);
        } catch (err) {
            const newMessage = {
                id: Date.now(),
                text: "Falha ao enviar, tente novamente",
                sender: "bot"
            };

            setMessages((prev) => [...prev, newMessage]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ backgroundImage: `url(${backgroundPath})` }} className="bg-cover bg-center bg-no-repeat min-h-screen py-8 px-8">
            <Heading />

            <MessageList messages={messages} loading={loading} />

            <FormChat onSendMessage={onSendMessage} disabled={loading} />
        </div>
    )
}

export default ChatDrHistoria;