import React, { createContext, useContext, useState, useCallback } from "react";

const PopupContext = createContext();

export function PopupProvider({ children }) {
  const [popup, setPopup] = useState({ open: false, message: "", type: "info" });

  const showPopup = useCallback((message, type = "info") => {
    setPopup({ open: true, message, type });
    setTimeout(() => setPopup(p => ({ ...p, open: false })), 2500);
  }, []);

  return (
    <PopupContext.Provider value={showPopup}>
      {children}
      {popup.open && (
        <div style={{
          position: "fixed", bottom: 40, left: "50%", transform: "translateX(-50%)", zIndex: 9999,
          background: popup.type === "error" ? "#f87171" : popup.type === "success" ? "#4ade80" : "#facc15",
          color: "#222", padding: "16px 32px", borderRadius: 8, boxShadow: "0 2px 8px #0002", fontWeight: 500
        }}>
          {popup.message}
        </div>
      )}
    </PopupContext.Provider>
  );
}

export function usePopup() {
  return useContext(PopupContext);
}
