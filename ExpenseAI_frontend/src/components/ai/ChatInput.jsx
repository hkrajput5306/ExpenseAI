import { useState } from "react";
import { Send } from "lucide-react";


const ChatInput = ({ onSend }) => {


    const [message,setMessage] = useState("");



    const send = ()=>{


        if(!message.trim()) return;


        onSend(message);


        setMessage("");


    };




    return (

        <div className="chat-input-box">


            <input

                className="chat-input"

                placeholder="Ask anything about your finances..."

                value={message}

                onChange={(e)=>setMessage(e.target.value)}

                onKeyDown={(e)=>{

                    if(e.key==="Enter"){

                        send();

                    }

                }}

            />



            <button

                className="send-button"

                onClick={send}

            >

                <Send size={20}/>

            </button>



        </div>

    );

};


export default ChatInput;