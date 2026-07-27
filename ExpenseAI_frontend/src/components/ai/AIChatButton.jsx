import { Bot } from "lucide-react";
import { motion } from "framer-motion";

const AIChatButton = ({ onClick }) => {

    return (

        <motion.button

            whileHover={{ scale: 1.08 }}

            whileTap={{ scale: 0.95 }}

            onClick={onClick}

            className="
                fixed
                bottom-6
                right-6
                h-16
                w-16
                rounded-full
                bg-gradient-to-r
                from-blue-600
                to-purple-600
                text-white
                shadow-2xl
                flex
                items-center
                justify-center
                z-50
            "

        >

            <Bot size={30} />

        </motion.button>

    );

};

export default AIChatButton;