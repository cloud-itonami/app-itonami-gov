import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKikan = defineObject({
  apiName: "Kikan",
  displayName: "行政機関",
  pluralDisplayName: "行政機関s",
  description: "A registered government agency (kikan) such as a ministry or bureau, representing the organizational fact of its existence in the public registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kikanName: str(),
    kikanRomaji: str(),
    kikanCategory: str(),
    registrationDate: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKoumuin = defineObject({
  apiName: "Koumuin",
  displayName: "公務員",
  pluralDisplayName: "公務員s",
  description: "A public official (koumuin) assigned to a government agency, representing the organizational fact of personnel assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    koumuinName: str(),
    koumuinRole: str(),
    appointmentDate: ts(),
    isServing: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJichitai = defineObject({
  apiName: "Jichitai",
  displayName: "自治体",
  pluralDisplayName: "自治体s",
  description: "A registered municipality (jichitai) such as a prefecture, city, town, or village in the public administrative ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jichitaiName: str(),
    jichitaiRomaji: str(),
    jichitaiLevel: str(),
    populationEstimate: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKoumuService = defineObject({
  apiName: "KoumuService",
  displayName: "行政サービス",
  pluralDisplayName: "行政サービスs",
  description: "An administrative service (koumu service) provided by a government agency, describing the scope and type of public service offered.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceCode: str(),
    serviceName: str(),
    serviceCategory: str(),
    isPubliclyAccessible: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKoumuCoverage = defineObject({
  apiName: "KoumuCoverage",
  displayName: "行政サービスカバレッジ",
  pluralDisplayName: "行政サービスカバレッジs",
  description: "A coverage record mapping which administrative services are available in which municipalities, tracking geographic service reach.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coverageScope: str(),
    coverageRate: dbl(),
    lastUpdated: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKoumuRegistryEntry = defineObject({
  apiName: "KoumuRegistryEntry",
  displayName: "行政登録記録",
  pluralDisplayName: "行政登録記録s",
  description: "An immutable registry entry recording a governance action (registration, deactivation, assignment) in the public administrative ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryType: str(),
    entryTimestamp: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkKikanHasKoumuin = defineLink({
  apiName: "kikanHasKoumuin",
  one: {
    object: objKikan,
    metadata: {
      apiName: "assignedOfficials",
      displayName: "assignedOfficials",
      pluralDisplayName: "assignedOfficials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKoumuin,
    metadata: {
      apiName: "parentAgency",
      displayName: "parentAgency",
      pluralDisplayName: "parentAgency",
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
      apiName: "providedServices",
      displayName: "providedServices",
      pluralDisplayName: "providedServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKoumuService,
    metadata: {
      apiName: "providingAgency",
      displayName: "providingAgency",
      pluralDisplayName: "providingAgency",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKoumuServiceCoveredByKoumuCoverage = defineLink({
  apiName: "koumuServiceCoveredByKoumuCoverage",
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
      apiName: "coveredService",
      displayName: "coveredService",
      pluralDisplayName: "coveredService",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKoumuCoverageAppliesToJichitai = defineLink({
  apiName: "koumuCoverageAppliesToJichitai",
  one: {
    object: objKoumuCoverage,
    metadata: {
      apiName: "coveredMunicipalities",
      displayName: "coveredMunicipalities",
      pluralDisplayName: "coveredMunicipalities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJichitai,
    metadata: {
      apiName: "applicableCoverage",
      displayName: "applicableCoverage",
      pluralDisplayName: "applicableCoverage",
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
      apiName: "referencingEntry",
      displayName: "referencingEntry",
      pluralDisplayName: "referencingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "govPublicRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "govPublicRegistryGovernedRecords",
      displayName: "govPublicRegistryGovernedRecords",
      pluralDisplayName: "govPublicRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKikan,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "govPublicRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "govPublicRegistryDomainItems",
      displayName: "govPublicRegistryDomainItems",
      pluralDisplayName: "govPublicRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKikan,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterKikan = defineCreateObjectAction({
  objectType: objKikan,
  apiName: "register-kikan",
  displayName: "Register Agency",
  description: "Registers a new government agency in the public administrative ledger, creating a Kikan object with initial properties and a corresponding KoumuRegistryEntry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kikanName: reqStr(),
    kikanRomaji: reqStr(),
    kikanCategory: reqStr(),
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
  description: "Assigns a public official to a government agency by creating the kikanHasKoumuin link and recording the assignment in the registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    koumuinName: reqStr(),
    koumuinRole: reqStr(),
    appointmentDate: reqTs(),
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
  description: "Marks a municipality as inactive in the public registry, setting isActive to false and recording the deactivation event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jichitaiName: reqStr(),
    jichitaiRomaji: reqStr(),
    jichitaiLevel: reqStr(),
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
  description: "Appends an immutable registry entry documenting a governance action, with validation digest and execution mode binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryType: reqStr(),
    entryTimestamp: reqTs(),
    statusLabel: reqStr(),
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
  description: "Updates the coverage rate and verification status for an administrative service's geographic reach across municipalities.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coverageScope: reqStr(),
    coverageRate: reqDbl(),
    lastUpdated: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
