/** Host-plugin contribution for dataset-governance-core.
 *
 *  Dataset lineage, consent, license, sensitivity, retention, access.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { datasetGovernanceCoreRoutes } from "./routes/dataset-governance-core";

export const hostPlugin: HostPlugin = {
  id: "dataset-governance-core",
  version: "1.0.0",
  manifest: {
    label: "Dataset Governance",
    description: "Dataset lineage, consent, license, sensitivity, retention, access.",
    icon: "Database",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core","entitlements-core"],
  resources: [
      "datasets.datasets",
      "datasets.versions",
      "datasets.lineage",
      "datasets.consent-records",
      "datasets.license-terms",
      "datasets.retention-policies",
      "datasets.access-requests"
  ],
  migrate,
  routes: [
    { mountPath: "/dataset-governance", router: datasetGovernanceCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";
