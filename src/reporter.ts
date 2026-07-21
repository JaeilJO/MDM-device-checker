import { DeviceIssue } from "./types";

// Print report
export function printReport(totalCount: number, issues: DeviceIssue[]): void {
  console.log(`Total devices: ${totalCount}\n`);

  if (issues.length === 0) {
    console.log("No issues found");
    return;
  }

  console.log(`Devices with issues: ${issues.length}\n`);
  for (const device of issues) {
    console.log(`- ${device.name}`);
    for (const issue of device.issues) {
      console.log(`    - ${issue}`);
    }
  }
}
