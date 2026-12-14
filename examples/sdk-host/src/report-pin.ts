import type { CompatibilityReportExpectation } from "@haya-inc/clawsembly/report-loader";

export const REPORT_EXPECTATION = {
  url: "https://haya-inc.github.io/clawsembly/data/compatibility.json",
  sha256: "57d228695a96e57626f5b0e48daae0b2ff745178a0ecc230ebd6e614ccdf93c7",
  maxAgeMs: 604800000,
  artifact: {
    package: "openclaw",
    version: "2026.12.10",
    integrity: "sha512-oERunOShJYs4NPndCVGsui/QwZAKuDCgTC8UprOh4tC6Ifk9ZutMIqHVVHlEb8zyBKUyI+MZiyZdmE0V4WEliQ=="
  },
  target: {
    runtime: "browserpod",
    runtimeVersion: "2.12.1"
  }
} as const satisfies CompatibilityReportExpectation;
