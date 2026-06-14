//useEffect and useState Hooks to manage state and side effects 
//in a functional component that embeds a Power BI report using the powerbi-client-react library. The component fetches the necessary embed configuration from a backend API and renders the Power BI report accordingly.
import React, { useEffect, useState } from "react";
//Axios for making HTTP requests to fetch the embed configuration from the backend API.
//Express server running on localhost:5000 with an endpoint /getEmbedInfo that returns the necessary information for embedding the Power BI report, including the report ID, embed URL, and access token.
// npm install axios
import axios from "axios";
//PowerBIEmbed component from the powerbi-client-react library to 
//render the Power BI report based on the fetched embed configuration. 
// The component also includes a callback function to log when the report is successfully embedded.
import { PowerBIEmbed } from "powerbi-client-react";
//models from the powerbi-client library to specify the token 
// type for embedding the report, which is set to models.TokenType.Embed in this case.
import { models } from "powerbi-client";

//Components - Class and Functional
//Functional Component with Power BI Embed
function PowerBiEmbedComponent() {

  const [embedConfig, setEmbedConfig] = useState(null);

  //Axios Methods - GET, POST, PUT, DELETE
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

      });
  }, []);

  // <> is a shorthand syntax for <React.Fragment>, 
  // which allows you to group multiple elements without 
  // adding an extra node to the DOM. 
  // In this case, it is used to wrap the heading and the 
  // PowerBIEmbed component together without introducing an additional 
  // div or other container element.
  return (
    <> 
    <h3>Power BI Report</h3>
      {embedConfig &&
        <PowerBIEmbed
          embedConfig={embedConfig}
          cssClassName={"report-style-class"}
          getEmbeddedComponent={(embeddedReport) => {
            console.log("Report embedded", embeddedReport);
          }}
        />
      }
    </>
  );
}

export default PowerBiEmbedComponent;