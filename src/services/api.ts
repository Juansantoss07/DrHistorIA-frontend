import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const api = async (question: string) => {

    try {

        const response = await axios.post(`${API_URL}history/question`, {
            question
        })
        

        return response.data.answer;

    } catch (err) {
        console.error("Erro ao buscar resposta no servidor", err);
        throw err;
    }
}