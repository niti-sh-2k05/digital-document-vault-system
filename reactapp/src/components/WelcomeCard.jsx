import React from "react";
import TypingText from "./TypingText";
import "./WelcomeCard.css";

const WelcomeCard = ({ isSearching }) => {
    return (
        <div className={`welcome-card ${isSearching ? "fade-out" : "fade-in"}`}>
            <div className="welcome-content">
                <h3 className="welcome-greeting">Hello,</h3>
                <TypingText
                    texts={["Welcome back!", "Your vault is safe.", "Find files quickly."]}
                    typingSpeed={200}
                    deletingSpeed={100}
                    delayBetween={1500}
                />
            </div>
        </div>
    );
};

export default WelcomeCard;
