import React from "react";
import ReactDOM from "react-dom/client";
import { StorageNotice } from "./components/StorageNotice";

// The full journey is the primary experience. Keep the visual studies available
// only when their explicit preview URL is requested.
async function start() {
const params = new URLSearchParams(location.search);
let Experience;
if (params.has("concept") || params.has("concepts")) {
  await import("./redesign.css");
  ({ Concepts: Experience } = await import("./Concepts"));
} else if (params.has("previous")) {
  await import("./redesign.css");
  ({ App: Experience } = await import("./RedesignApp"));
} else {
  await Promise.all([
    import("@fontsource/modak/latin-400.css"),
    import("@fontsource/fredoka/latin-400.css"),
    import("@fontsource/fredoka/latin-500.css"),
    import("@fontsource/fredoka/latin-600.css"),
    import("@fontsource/fredoka/latin-700.css"),
    import("@fontsource/caveat/latin-400.css"),
    import("@fontsource/caveat/latin-500.css"),
    import("./design/system.css"),
  ]);
  ({ App: Experience } = await import("./App"));
}
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><Experience />{!params.has("concept") && !params.has("concepts") && !params.has("previous") && <StorageNotice />}</React.StrictMode>,
);

}
start();
