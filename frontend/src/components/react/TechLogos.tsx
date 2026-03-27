// src/components/react/TechLogos.tsx
import React from "react";
import ReactLogo from "../../assets/icons/reactjs-icon.svg";
import JavaLogo from "../../assets/icons/java-icon.svg";
import PythonLogo from "../../assets/icons/python-icon.svg";
import TypeScriptLogo from "../../assets/icons/typescriptlang-icon.svg";
import JavaScriptLogo from "../../assets/icons/javascript-icon.svg";

function TechLogos() {
  return (
    <div className="flex gap-10 w-fit">
      <img src={ReactLogo.src} alt="React" />
      <img src={JavaLogo.src} alt="Java" />
      <img src={PythonLogo.src} alt="Python" />
      <img src={TypeScriptLogo.src} alt="TypeScript" />
      <img src={JavaScriptLogo.src} alt="JavaScript" />
    </div>
  );
}

export default TechLogos;
