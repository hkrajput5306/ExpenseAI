import {
    Bot,
    User
} from "lucide-react";



const ChatBubble = ({ message }) => {


    const isUser = message.sender === "user";



    return (

        <div

            className={
                isUser
                ?
                "message-row user-row"
                :
                "message-row ai-row"
            }

        >




            <div className="message-wrapper">



                <div

                    className={
                        isUser
                        ?
                        "avatar user-avatar"
                        :
                        "avatar ai-avatar"
                    }

                >

                    {
                        isUser
                        ?
                        <User size={18}/>
                        :
                        <Bot size={18}/>
                    }


                </div>







                <div

                    className={
                        isUser
                        ?
                        "message user-message"
                        :
                        "message ai-message"
                    }

                >

                    {message.text}


                </div>




            </div>



        </div>

    );

};


export default ChatBubble;