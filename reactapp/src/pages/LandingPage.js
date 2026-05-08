import React, { useEffect } from "react";
import "../styles/Animation.css";
import VaultLogo from "../assests/vaultLogo";

const LandingPage = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 6000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="landing-container">
      <div className="logo-container">
        <div className="vault-logo"> <VaultLogo /></div>
        <h1 className="landing-title">Digital Document Vault System</h1>
        <h5 className="landing-title">Designed by NITISH T</h5>
        <p>Welcoming you!</p>
        <div className="loader">.</div>
      </div>
    </div>
  );
};

export default LandingPage;
