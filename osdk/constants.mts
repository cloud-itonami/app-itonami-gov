export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gov" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.govpublicregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGov" as const;
export const ONTOLOGY_DISPLAY_NAME = "Public Agency Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the public reference layer of Japanese government agencies, officials, municipalities, and administrative service coverage — a non-PII registry of organizational facts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "govPublicRegistryToRepositoryAnchor",
    "fromObject": "Kikan",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "govPublicRegistryToCanonicalParent",
    "fromObject": "Kikan",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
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
  "deactivate-jichitai": {
    "objectType": "Jichitai",
    "primaryKey": "entityId"
  },
  "record-koumu-registry-entry": {
    "objectType": "KoumuRegistryEntry",
    "primaryKey": "entityId"
  },
  "update-koumu-service-coverage": {
    "objectType": "KoumuCoverage",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
