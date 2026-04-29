/** dataset-governance-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const datasetGovernanceCoreRoutes = new Hono();
datasetGovernanceCoreRoutes.use("*", requireAuth);

datasetGovernanceCoreRoutes.get("/", (c) => c.json({
  plugin: "dataset-governance-core",
  status: "scaffold",
  resources: ["datasets.datasets","datasets.versions","datasets.lineage","datasets.consent-records","datasets.license-terms","datasets.retention-policies","datasets.access-requests"],
}));
