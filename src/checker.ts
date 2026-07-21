import { ManagedDevice, DeviceIssue } from "./types.js";
import { STALE_DAYS_THRESHOLD } from "./config.js";

// Find devices with issues
export function findIssues(devices: ManagedDevice[]): DeviceIssue[] {
  const now = new Date();
  const results: DeviceIssue[] = [];

  for (const device of devices) {
    const issues: string[] = [];

    // Check A: No connection for a long time
    const lastSync = new Date(device.lastSyncDateTime);
    const daysSinceSync = Math.floor(
      (now.getTime() - lastSync.getTime()) / (1000 * 60 * 60 * 24),
    );
    if (daysSinceSync >= STALE_DAYS_THRESHOLD) {
      issues.push(`${daysSinceSync} days since last sync`);
    }

    // Check B: Security status is not compliant
    if (device.complianceState !== "compliant") {
      issues.push(`Security status: ${device.complianceState}`);
    }

    if (issues.length > 0) {
      results.push({ name: device.deviceName, issues });
    }
  }

  return results;
}
