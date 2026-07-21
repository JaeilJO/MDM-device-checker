import { getToken } from "./src/auth.ts";
import { fetchDevices } from "./src/devices.ts";
import { findIssues } from "./src/checker.ts";
import { printReport } from "./src/reporter.ts";
import { sendToSlack } from "./src/slack.ts";

async function main(): Promise<void> {
  // Get access token
  const token = await getToken();
  if (!token) {
    console.log("Login failed");
    return;
  }
  console.log("Login successful!");

  // Fetch devices
  const devices = await fetchDevices(token);

  // Find issues
  const issues = findIssues(devices);

  // Print report
  printReport(devices.length, issues);

  // Send to Slack
  await sendToSlack(issues);
}

main();
