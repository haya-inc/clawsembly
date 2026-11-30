import type { CompatibilityReportExpectation } from "@haya-inc/clawsembly/report-loader";

export const REPORT_EXPECTATION = {
  url: "https://haya-inc.github.io/clawsembly/data/compatibility.json",
  sha256: "57248da91e0a9fdc44de501fc7d743841cdfd71ec3a50923af595e7a1c733aff",
  maxAgeMs: 604800000,
  artifact: {
    package: "openclaw",
    version: "2026.11.12",
    integrity: "sha512-YI/DYLQ3t59tMQoWcePggR0X56QUu7odOQf1wj4uNUURjPqdMuUktnxr+E/JKD3zM9NVlgOZwXNubyzGqv+3Hg=="
  },
  target: {
    runtime: "browserpod",
    runtimeVersion: "2.12.1"
  }
} as const satisfies CompatibilityReportExpectation;
