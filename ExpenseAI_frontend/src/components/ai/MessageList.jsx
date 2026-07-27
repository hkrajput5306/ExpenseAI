import ChatBubble from "./ChatBubble";
import TypingIndicator from "./TypingIndicator";

const MessageList = ({ messages, loading }) => {
    return (
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.map((message, index) => (
                <ChatBubble
                    key={index}
                    message={message}
                />
            ))}

            {loading && <TypingIndicator />}
        </div>
    );
};

export default MessageList;