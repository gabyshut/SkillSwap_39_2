import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import Footer from "./shared/ui/Footer/Footer.tsx";
import Button from "./shared/ui/Button";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
    <Button text="Войти" variant="default" />
    <Button text="Зарегистрироваться" variant="registration" />
    <Footer/>
  </React.StrictMode>
);
