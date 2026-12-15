export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-jsic-4113" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-jsic-411-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.animationproductionstudio" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiJsic4113" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Animation Production Studio" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent animation production studio that owns its cuts, layers, rights records, and delivery history rather than renting a closed production-management SaaS." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/animation-production-studio-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionProject": "entityId",
  "AnimationCut": "entityId",
  "RightsRecord": "entityId",
  "DeliveryManifest": "entityId",
  "StudioActor": "entityId",
  "ProductionGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-production-cut": {
    "objectType": "AnimationCut",
    "primaryKey": "entityId"
  },
  "register-rights-record": {
    "objectType": "RightsRecord",
    "primaryKey": "entityId"
  },
  "finalize-delivery-manifest": {
    "objectType": "DeliveryManifest",
    "primaryKey": "entityId"
  },
  "enroll-studio-actor": {
    "objectType": "StudioActor",
    "primaryKey": "entityId"
  },
  "run-production-audit": {
    "objectType": "ProductionGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
