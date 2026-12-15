export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6210" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-621-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.forestryoperationsisco6210" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6210" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Forestry Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent forestry operator where a robot performs stand surveying, felling-support and replanting-assist tasks under a governor-gated actor, with the operator retaining their own ha" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/forestry-operations-isco-6210-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ForestryStand": "standId",
  "FellingOperation": "operationId",
  "HarvestRecord": "harvestId",
  "EnvironmentalCompliance": "complianceId",
  "RobotTaskAssignment": "taskId",
  "ForestryGovernorPolicy": "policyId"
} as const;
export const ACTION_BINDINGS = {
  "approve-felling-operation": {
    "objectType": "FellingOperation",
    "primaryKey": "operationId"
  },
  "dispatch-robot-task": {
    "objectType": "RobotTaskAssignment",
    "primaryKey": "taskId"
  },
  "record-harvest": {
    "objectType": "HarvestRecord",
    "primaryKey": "harvestId"
  },
  "file-compliance-assessment": {
    "objectType": "EnvironmentalCompliance",
    "primaryKey": "complianceId"
  },
  "update-governor-policy": {
    "objectType": "ForestryGovernorPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
