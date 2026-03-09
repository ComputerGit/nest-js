import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AppQueryProvider } from "./app/providers/query-provider";

import "./index.css";

// Global library styles
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "swiper/css";
import "swiper/css/pagination";

// Mantine
import { MantineProvider, createTheme } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

const theme = createTheme({
  primaryColor: "blue",
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppQueryProvider>
      <MantineProvider theme={theme}>
        <Notifications />
        <App />
      </MantineProvider>
    </AppQueryProvider>
  </React.StrictMode>,
);
