import { useState } from "react";
import "./storage-notice.css";

const NOTICE_KEY = "the-sip-storage-notice";
function isAcknowledged() {
  try { return window.sessionStorage.getItem(NOTICE_KEY) === "seen"; }
  catch { return false; }
}
export function StorageNotice() {
  const [visible, setVisible] = useState(() => !isAcknowledged());
  if (!visible) return null;
  function acknowledge() {
    try { window.sessionStorage.setItem(NOTICE_KEY, "seen"); } catch {}
    setVisible(false);
  }
  return (
    <aside className="sip-storage-notice" aria-label="Privacy and browser storage">
      <div>
        <strong>Privacy &amp; cookies</strong>
        <p>We use session storage to remember your age confirmation and this notice for this browser session. This site does not use optional analytics or advertising cookies.</p>
      </div>
      <button type="button" onClick={acknowledge}>GOT IT</button>
    </aside>
  );
}
