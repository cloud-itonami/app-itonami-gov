import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-gov under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKikan = defineObject({
  apiName: "Kikan",
  displayName: "Agency",
  pluralDisplayName: "Agencys",
  description: "A government agency or ministry registered in the public reference layer (e.g. 厚生労働省).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kikanName: str(),
    kikanNameRomaji: str(),
    isicCode: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKoumuin = defineObject({
  apiName: "Koumuin",
  displayName: "Official",
  pluralDisplayName: "Officials",
  description: "A public official or civil servant associated with a government agency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shokumu: str(),
    shokumuRomaji: str(),
    ninmuKikanId: str(),
    ninmuStartAt: ts(),
    ninmuEndAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJichitai = defineObject({
  apiName: "Jichitai",
  displayName: "Municipality",
  pluralDisplayName: "Municipalitys",
  description: "A local government entity — municipality, ward, or prefecture — in the public registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jichitaiName: str(),
    jichitaiNameRomaji: str(),
    jyuukouKoukokuCode: str(),
    jyuukouKoukokuCodePrefecture: str(),
    populationEstimate: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKoumuService = defineObject({
  apiName: "KoumuService",
  displayName: "Public Service",
  pluralDisplayName: "Public Services",
  description: "A public administrative service offered by an agency or municipality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceCode: str(),
    serviceDescription: str(),
    serviceCategory: str(),
    processingDaysEstimate: int(),
    isOnlineAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKoumuCoverage = defineObject({
  apiName: "KoumuCoverage",
  displayName: "Service Coverage Record",
  pluralDisplayName: "Service Coverage Records",
  description: "A record mapping which agency or municipality provides a specific public service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coverageStatus: str(),
    coverageStartAt: ts(),
    coverageEndAt: ts(),
    coverageNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKoumuRegistryEntry = defineObject({
  apiName: "KoumuRegistryEntry",
  displayName: "Registry Entry",
  pluralDisplayName: "Registry Entrys",
  description: "An immutable audit entry recording a change to the public reference layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryType: str(),
    entryTimestamp: ts(),
    entryActorId: str(),
    entryPayloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkKikanHasKoumuin = defineLink({
  apiName: "kikanHasKoumuin",
  one: {
    object: objKikan,
    metadata: {
      apiName: "officials",
      displayName: "officials",
      pluralDisplayName: "officials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKoumuin,
    metadata: {
      apiName: "agency",
      displayName: "agency",
      pluralDisplayName: "agency",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKikanProvidesKoumuService = defineLink({
  apiName: "kikanProvidesKoumuService",
  one: {
    object: objKikan,
    metadata: {
      apiName: "services",
      displayName: "services",
      pluralDisplayName: "services",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKoumuService,
    metadata: {
      apiName: "agency",
      displayName: "agency",
      pluralDisplayName: "agency",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJichitaiProvidesKoumuService = defineLink({
  apiName: "jichitaiProvidesKoumuService",
  one: {
    object: objJichitai,
    metadata: {
      apiName: "services",
      displayName: "services",
      pluralDisplayName: "services",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKoumuService,
    metadata: {
      apiName: "municipality",
      displayName: "municipality",
      pluralDisplayName: "municipality",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKoumuServiceHasCoverage = defineLink({
  apiName: "koumuServiceHasCoverage",
  one: {
    object: objKoumuService,
    metadata: {
      apiName: "coverageRecords",
      displayName: "coverageRecords",
      pluralDisplayName: "coverageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKoumuCoverage,
    metadata: {
      apiName: "service",
      displayName: "service",
      pluralDisplayName: "service",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKoumuRegistryEntryReferencesKikan = defineLink({
  apiName: "koumuRegistryEntryReferencesKikan",
  one: {
    object: objKoumuRegistryEntry,
    metadata: {
      apiName: "referencedAgencies",
      displayName: "referencedAgencies",
      pluralDisplayName: "referencedAgencies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKikan,
    metadata: {
      apiName: "entry",
      displayName: "entry",
      pluralDisplayName: "entry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterKikan = defineCreateObjectAction({
  objectType: objKikan,
  apiName: "register-kikan",
  displayName: "Register Agency",
  description: "Register a new government agency in the public reference layer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kikanName: reqStr(),
    kikanNameRomaji: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignKoumuinToKikan = defineCreateObjectAction({
  objectType: objKoumuin,
  apiName: "assign-koumuin-to-kikan",
  displayName: "Assign Official to Agency",
  description: "Link a public official to their governing agency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shokumu: reqStr(),
    shokumuRomaji: reqStr(),
    ninmuKikanId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateKoumuServiceCoverage = defineCreateObjectAction({
  objectType: objKoumuCoverage,
  apiName: "update-koumu-service-coverage",
  displayName: "Update Service Coverage",
  description: "Update the coverage status or scope of a public service.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coverageStatus: reqStr(),
    coverageStartAt: reqTs(),
    coverageEndAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateJichitai = defineCreateObjectAction({
  objectType: objJichitai,
  apiName: "deactivate-jichitai",
  displayName: "Deactivate Municipality",
  description: "Mark a municipality record as inactive in the registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jichitaiName: reqStr(),
    jichitaiNameRomaji: reqStr(),
    jyuukouKoukokuCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordKoumuRegistryEntry = defineCreateObjectAction({
  objectType: objKoumuRegistryEntry,
  apiName: "record-koumu-registry-entry",
  displayName: "Record Registry Entry",
  description: "Append an immutable audit entry for a registry change.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryType: reqStr(),
    entryTimestamp: reqTs(),
    entryActorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
