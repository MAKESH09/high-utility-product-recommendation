import React from "react";

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <div className="left-panel">
        <div className="left-content">
          <h1>HIGH UTILITY MINING</h1>
          <p>MARKET BASKET ANALYSIS + PRODUCT RECOMMENDATION</p>
        </div>
      </div>
      <div className="right-panel">
        <div className="card">{children}</div>
      </div>
    </div>
  );
}
