import React, { useEffect, useState } from "react";
import axios from "axios";
import { PowerBIEmbed } from "powerbi-client-react";
import { models } from "powerbi-client";
import "./PowerBiEmbed.css"; // custom CSS file

function PowerBiEmbedComponent() {
  const [embedConfig, setEmbedConfig] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/getEmbedInfo")
      .then(res => {
        setEmbedConfig({
          type: "report",
          id: res.data.reportId,
          embedUrl: res.data.embedUrl,
          accessToken: res.data.embedToken,
          tokenType: models.TokenType.Embed
        });
      })
      .catch(err => console.error("Error fetching embed info:", err));
  }, []);

  return (
    <div className="report-container">
      <header className="report-header">
        <h2>📊 Power BI Report</h2>
      </header>

      <main className="report-body">
        {embedConfig ? (
          <PowerBIEmbed
            embedConfig={embedConfig}
            cssClassName={"report-frame"}
            getEmbeddedComponent={(embeddedReport) => {
              console.log("Report embedded", embeddedReport);
            }}
          />
        ) : (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading report...</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default PowerBiEmbedComponent;
