import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout";
import { Home } from "./pages/home";
import { ChatBot } from "./pages/chatbot";
import { Schemes } from "./pages/schemes";
import { SchemeDetail } from "./pages/scheme-detail";
import { EligibilityChecker } from "./pages/eligibility-checker";
import { FormAssistant } from "./pages/form-assistant";
import { Admin } from "./pages/admin";
import { Settings } from "./pages/settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "chat", Component: ChatBot },
      { path: "schemes", Component: Schemes },
      { path: "schemes/:id", Component: SchemeDetail },
      { path: "eligibility", Component: EligibilityChecker },
      { path: "form-assistant", Component: FormAssistant },
      { path: "admin", Component: Admin },
      { path: "settings", Component: Settings },
    ],
  },
]);
