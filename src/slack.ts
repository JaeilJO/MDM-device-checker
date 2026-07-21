import { DeviceIssue } from "./types.js";
import { SLACK_WEBHOOK_URL } from "./config.js";

// 문제 기기 목록을 슬랙 메시지로 보냄
export async function sendToSlack(issues: DeviceIssue[]): Promise<void> {
  if (!SLACK_WEBHOOK_URL) {
    console.log("(Slack webhook URL is not set, skipping notification)");
    return;
  }

  let text: string;
  if (issues.length === 0) {
    text = "MDM check completed: No issues found";
  } else {
    const lines = issues.map((device) => {
      const detail = device.issues.join(", ");
      return `• ${device.name} — ${detail}`;
    });
    text = `MDM check: ${issues.length} devices with issues\n${lines.join("\n")}`;
  }

  const response = await fetch(SLACK_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (response.ok) {
    console.log("Slack notification sent successfully");
  } else {
    console.error("Slack notification failed:", response.status);
  }
}
