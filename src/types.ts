export interface ManagedDevice {
  deviceName: string;
  operatingSystem: string;
  complianceState: string;
  lastSyncDateTime: string;
}

export interface DeviceIssue {
  name: string;
  issues: string[];
}
