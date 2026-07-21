import { ManagedDevice } from "./types";

// Fetch devices from Graph API using token
export async function fetchDevices(token: string): Promise<ManagedDevice[]> {
  const response = await fetch(
    "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices",
    { headers: { Authorization: `Bearer ${token}` } },
  );
  const data = (await response.json()) as { value: ManagedDevice[] };
  return data.value ?? [];
}
