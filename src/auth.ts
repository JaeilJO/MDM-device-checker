import { ConfidentialClientApplication } from "@azure/msal-node";
import { TENANT_ID, CLIENT_ID, CLIENT_SECRET } from "./config.js";

const app = new ConfidentialClientApplication({
  auth: {
    clientId: CLIENT_ID ?? "",
    authority: `https://login.microsoftonline.com/${TENANT_ID ?? ""}`,
    clientSecret: CLIENT_SECRET,
  },
});

// Login and get token. If failed, print the reason and return null.
export async function getToken(): Promise<string | null> {
  try {
    const result = await app.acquireTokenByClientCredential({
      scopes: ["https://graph.microsoft.com/.default"],
    });

    if (!result || !result.accessToken) {
      console.error("Failed to get token.");
      return null;
    }
    return result.accessToken;
  } catch (error: any) {
    // Print the real reason of failure
    console.error("Login error:", error.errorCode ?? error.message);
    console.error("Detailed information:", error.errorMessage ?? error);
    return null;
  }
}
