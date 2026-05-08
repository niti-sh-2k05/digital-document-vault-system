import React, { useEffect, useState } from "react";

const texts = ["Safe", "Secure", "Easy Access"];

const WelcomeMessage = () => {
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[index % texts.length];
    const typingSpeed = isDeleting ? 80 : 150;

    const timer = setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting ? current.substring(0, prev.length - 1) : current.substring(0, prev.length + 1)
      );

      if (!isDeleting && displayText === current) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % texts.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, index]);

  return (
    <>
      <style>{`
        .welcome-card {
          background: #7dccfa;
          border-radius: 10px;
          padding: 20px 30px;
          margin: 20px auto;
          text-align: center;
          max-width: 600px;
          color: #fff;
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
        }
        .welcome-card h2 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 600;
        }
        .highlight {
          color: blue;
          font-weight: bold;
        }
        .typing-wrapper {
          display: inline-block;
          min-width: 12ch;
          text-align: left;
          white-space: nowrap;
        }
        .typing {
          font-weight: 600;
          color: darkblue;
        }
        .cursor {
          display: inline-block;
          width: 2px;
          background: #fff;
          margin-left: 3px;
          animation: blink 0.8s infinite;
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>

      <div className="welcome-card">
        <h2>
          Welcome to <span className="highlight">Digital Vault</span> —{" "}
          <span className="typing-wrapper">
            <span className="typing">{displayText}</span>
            <span className="cursor">|</span>
          </span>
        </h2>
      </div>
    </>
  );
};

export default WelcomeMessage;
