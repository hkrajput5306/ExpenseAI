import { Sparkles } from "lucide-react";


const questions = [

    "Analyze my spending",

    "How can I save more money?",

    "Create a monthly budget",

    "Where am I overspending?",

    "Suggest financial goals",

    "Give me investment tips"

];



const SuggestedQuestions = ({ onSelect }) => {


    return (

        <div className="suggestion-container">



            <div className="suggestion-header">


                <Sparkles size={18}/>


                <h3>

                    Suggested Questions

                </h3>


            </div>





            <div className="suggestion-grid">


                {

                    questions.map((question)=>(


                        <button

                            key={question}

                            onClick={()=>onSelect(question)}

                            className="suggestion-button"

                        >

                            {question}


                        </button>


                    ))

                }


            </div>




        </div>

    );

};


export default SuggestedQuestions;