import React, { useState, useEffect } from "react";
import "./TypingText.css";

const TypingText = ({ texts, typingSpeed = 100, deletingSpeed = 60, delayBetween = 1500 }) => {
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentText = texts[index];
        const speed = isDeleting ? deletingSpeed : typingSpeed;

        const timeout = setTimeout(() => {
            if (!isDeleting && text === currentText) {
                setTimeout(() => setIsDeleting(true), delayBetween);
            } else if (isDeleting && text === "") {
                setIsDeleting(false);
                setIndex((prev) => (prev + 1) % texts.length);
            } else {
                const updatedText = isDeleting
                    ? currentText.substring(0, text.length - 1)
                    : currentText.substring(0, text.length + 1);
                setText(updatedText);
            }
        }, speed);

        return () => clearTimeout(timeout);
    }, [text, isDeleting, index, texts, typingSpeed, deletingSpeed, delayBetween]);

    return (
        <span className="typing-text">
            {text}
            <span className="cursor" />
        </span>
    );
};

export default TypingText;
