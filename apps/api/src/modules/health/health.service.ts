export function getHealthStatus() {
  return {
    status: "ok" as const,
    service: "diffpilot-api",
  };
}
