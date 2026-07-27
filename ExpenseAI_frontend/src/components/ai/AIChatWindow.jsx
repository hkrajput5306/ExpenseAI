import { useEffect, useRef, useState } from "react";
import { Bot, X } from "lucide-react";

import ChatInput from "./ChatInput";
import MessageList from "./MessageList";
import SuggestedQuestions from "./SuggestedQuestions";

import { askAI } from "../../api/aiApi";

const AIChatWindow = ({ open, onClose }) => {

    const [messages, setMessages] = useState([
        {
            sender: "ai",
            text: "👋 Hello! I'm your ExpenseAI Assistant.\n\nI can analyze your spending, suggest budgets, explain financial concepts and answer questions about your expenses."
        }
    ]);

    const [loading, setLoading] = useState(false);

    const bottomRef = useRef(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages, loading]);

    const handleSend = async (question) => {

        const userMessage = {
            sender: "user",
            text: question
        };

        setMessages(prev => [...prev, userMessage]);

        setLoading(true);

        try {

            const response = await askAI(question);

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: response.answer ?? response.response ?? response
                }
            ]);

        } catch (error) {

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "❌ Sorry, something went wrong while contacting the AI."
                }
            ]);

        } finally {

            setLoading(false);

        }

    };

    if (!open) return null;

    return (

        <div className="fixed bottom-24 right-6 w-[390px] h-[650px] bg-slate-900 rounded-3xl shadow-2xl flex flex-col z-50 border border-slate-700">

            {/* Header */}

            <div className="flex justify-between items-center px-5 py-4 border-b border-slate-700">

                <div className="flex items-center gap-3">

                    <div className="bg-blue-600 text-white p-2 rounded-full">

                        <Bot size={20} />

                    </div>

                    <div>

                        <h2 className="font-bold">
                            ExpenseAI
                        </h2>

                        <p className="text-xs text-slate-400">
                            AI Financial Assistant
                        </p>

                    </div>

                </div>

                <button onClick={onClose}>

                    <X />

                </button>

            </div>

            {/* Suggested Questions */}

            {messages.length === 1 && (

                <SuggestedQuestions
                    onSelect={handleSend}
                />

            )}

            {/* Chat */}

            <MessageList

                messages={messages}

                loading={loading}

            />

            <div ref={bottomRef} />

            {/* Input */}

            <div className="border-t border-slate-700 p-4">

                <ChatInput

                    onSend={handleSend}

                />

            </div>

        </div>

    );

};

export default AIChatWindow;