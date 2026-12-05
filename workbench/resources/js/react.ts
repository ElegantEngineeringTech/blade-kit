import { createElement, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../css/demo.css";
import App from "./react/App";

// No JSX here: this file is outside react/, whose tsconfig.json compiles JSX with React
// (the root one inherits Vue's jsxImportSource from @vue/tsconfig).
createRoot(document.getElementById("app")!).render(
    createElement(StrictMode, null, createElement(App)),
);
