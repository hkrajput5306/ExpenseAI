import { useEffect, useRef, useState } from "react";
import { Bot, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import ChatInput from "../components/ai/ChatInput";
import ChatBubble from "../components/ai/ChatBubble";
import TypingIndicator from "../components/ai/TypingIndicator";
import SuggestedQuestions from "../components/ai/SuggestedQuestions";

import { askAI } from "../api/aiApi";

import "../styles/aiAssistant.css";


const AIAssistant = () => {


    const [messages, setMessages] = useState([]);



    const [loading,setLoading] = useState(false);



    const bottomRef = useRef(null);

    const chatRef = useRef(null);

    useEffect(() => {

        if(chatRef.current){
    
            chatRef.current.scrollTop =
                chatRef.current.scrollHeight;
    
        }
    
    }, [messages, loading]);



    const sendMessage = async(question)=>{


        if(!question.trim()) return;



        setMessages(prev=>[

            ...prev,

            {
                sender:"user",
                text:question
            }

        ]);



        setLoading(true);




        try{


            const response = await askAI(question);



            setMessages(prev=>[

                ...prev,

                {

                    sender:"ai",

                    text:
                    response.answer ??
                    response.response ??
                    response

                }

            ]);



        }
        catch(error){


            setMessages(prev=>[

                ...prev,

                {

                    sender:"ai",

                    text:"❌ Unable to connect with AI."

                }

            ]);


        }
        finally{


            setLoading(false);


        }


    };







    return (

        <motion.div
        
            initial={{
                opacity:0,
                y:20
            }}
        
            animate={{
                opacity:1,
                y:0
            }}
        
            transition={{
                duration:0.4
            }}
        
            className="ai-page"
        
        >
        

            {/* Chat Section */}
        
        
            <div className="chat-container">

            <div className="chat-messages" ref={chatRef}>


                {
                    messages.length === 0 && (

                        <SuggestedQuestions
                            onSelect={sendMessage}
                        />

                    )
                }



                {
                    messages.map((message,index)=>(

                        <ChatBubble

                            key={index}

                            message={message}

                        />

                    ))
                }



                {
                    loading && <TypingIndicator/>
                }



                <div ref={bottomRef}/>


            </div>

            </div>
        
        
            {/* Input */}
        
        
            <div className="chat-input-wrapper">
        
        
                <ChatInput
        
                    onSend={sendMessage}
        
                />
        
        
            </div>
        
        
        
        
        
        
        
            <div className="ai-footer">
        
        
                <Sparkles size={14}/>
        
        
                <span>
        
                    AI suggestions are generated automatically. Verify important decisions.
        
                </span>
        
        
            </div>
        
        
        
        </motion.div>
        
        );

};


export default AIAssistant;