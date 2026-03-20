import React from "react";
import ReactDOM from "react-dom/client";
import Login from "./login";
import Signin from "./signin";
import Chat from "./chat";

const path = window.location.pathname;

let Component;

if (path === "/signin") {
  Component = Signin;
} else if (path === "/chat") {
  Component = Chat;
} else {
  Component = Login;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <Component />
);