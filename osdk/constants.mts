export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gov" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.govpublicregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGov" as const;
export const ONTOLOGY_DISPLAY_NAME = "Government Public Reference Layer" as const;
export const ONTOLOGY_SUMMARY = "Ontology for registering and querying public administrative entities — agencies, officials, and municipalities — as AT PDS records without any citizen-level PII." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gov-public-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Kikan": "entityId",
  "Koumuin": "entityId",
  "Jichitai": "entityId",
  "KoumuService": "entityId",
  "KoumuCoverage": "entityId",
  "KoumuRegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-kikan": {
    "objectType": "Kikan",
    "primaryKey": "entityId"
  },
  "assign-koumuin-to-kikan": {
    "objectType": "Koumuin",
    "primaryKey": "entityId"
  },
  "update-koumu-service-coverage": {
    "objectType": "KoumuCoverage",
    "primaryKey": "entityId"
  },
  "deactivate-jichitai": {
    "objectType": "Jichitai",
    "primaryKey": "entityId"
  },
  "record-koumu-registry-entry": {
    "objectType": "KoumuRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
