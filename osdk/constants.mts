export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0127" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-012-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.beveragecropplantationops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0127" as const;
export const ONTOLOGY_DISPLAY_NAME = "Beverage Crop Plantation Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev. 4 0127 (Growing of beverage crops) covering plantation blocks, field operations, supply procurement, and governor-gated decision flow." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/beverage-crop-plantation-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PlantationBlock": "blockId",
  "FieldOperation": "operationId",
  "SupplyProcurement": "procurementId",
  "GovernorDecision": "decisionId",
  "PlantationOperator": "operatorId",
  "YieldMeasurement": "measurementId"
} as const;
export const ACTION_BINDINGS = {
  "register-plantation-block": {
    "objectType": "PlantationBlock",
    "primaryKey": "blockId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "operationId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "record-supply-delivery": {
    "objectType": "SupplyProcurement",
    "primaryKey": "procurementId"
  },
  "log-yield-measurement": {
    "objectType": "YieldMeasurement",
    "primaryKey": "measurementId"
  },
  "certify-plantation-operator": {
    "objectType": "PlantationOperator",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
