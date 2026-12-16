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

export const objMediaWork = defineObject({
  apiName: "MediaWork",
  displayName: "Media Work",
  pluralDisplayName: "Media Works",
  description: "A public-domain audiovisual work (film, animation, newsreel, short film, silent film, trailer, or related still) eligible for colorization and restoration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    workType: str(),
    originalYear: int(),
    sourceMaterialUri: str(),
    ingestedAt: ts(),
    isRestorable: bool(),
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

export const objProvenanceBundle = defineObject({
  apiName: "ProvenanceBundle",
  displayName: "Provenance Bundle",
  pluralDisplayName: "Provenance Bundles",
  description: "A machine-readable evidence package recording the public-domain status of a media work across jurisdictions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    evidenceType: str(),
    evidenceUri: str(),
    recordedAt: ts(),
    confidenceScore: dbl(),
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

export const objRightsScreening = defineObject({
  apiName: "RightsScreening",
  displayName: "Rights Screening",
  pluralDisplayName: "Rights Screenings",
  description: "A per-jurisdiction rights screening record delegated to copyright.etzhayyim.com, determining whether a work is publishable in a given territory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    screeningStatus: str(),
    submittedAt: ts(),
    resolvedAt: ts(),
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

export const objColorizationRun = defineObject({
  apiName: "ColorizationRun",
  displayName: "Colorization Run",
  pluralDisplayName: "Colorization Runs",
  description: "An execution of the colorization and restoration pipeline for a specific media work, tracking processing state and quality metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    qualityScore: dbl(),
    targetLanguage: str(),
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

export const objDerivativeAsset = defineObject({
  apiName: "DerivativeAsset",
  displayName: "Derivative Asset",
  pluralDisplayName: "Derivative Assets",
  description: "A published colorized or restored derivative output, released with a machine-readable notice separating source public-domain evidence from new restoration contribution rights.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetUri: str(),
    publicationNotice: str(),
    publishedAt: ts(),
    isPublished: bool(),
    resolutionTier: str(),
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

export const objReviewConclusion = defineObject({
  apiName: "ReviewConclusion",
  displayName: "Review Conclusion",
  pluralDisplayName: "Review Conclusions",
  description: "A human reviewer's jurisdiction-specific public-domain conclusion, required before any derivative asset can be published.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerId: str(),
    jurisdiction: str(),
    conclusion: str(),
    signedAt: ts(),
    rationale: str(),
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

export const linkHasProvenanceBundle = defineLink({
  apiName: "hasProvenanceBundle",
  one: {
    object: objMediaWork,
    metadata: {
      apiName: "provenanceBundles",
      displayName: "provenanceBundles",
      pluralDisplayName: "provenanceBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceBundle,
    metadata: {
      apiName: "sourceWork",
      displayName: "sourceWork",
      pluralDisplayName: "sourceWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasRightsScreening = defineLink({
  apiName: "hasRightsScreening",
  one: {
    object: objMediaWork,
    metadata: {
      apiName: "rightsScreenings",
      displayName: "rightsScreenings",
      pluralDisplayName: "rightsScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRightsScreening,
    metadata: {
      apiName: "screenedWork",
      displayName: "screenedWork",
      pluralDisplayName: "screenedWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesColorizationRun = defineLink({
  apiName: "producesColorizationRun",
  one: {
    object: objMediaWork,
    metadata: {
      apiName: "colorizationRuns",
      displayName: "colorizationRuns",
      pluralDisplayName: "colorizationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColorizationRun,
    metadata: {
      apiName: "sourceWork",
      displayName: "sourceWork",
      pluralDisplayName: "sourceWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkYieldsDerivativeAsset = defineLink({
  apiName: "yieldsDerivativeAsset",
  one: {
    object: objColorizationRun,
    metadata: {
      apiName: "derivativeAssets",
      displayName: "derivativeAssets",
      pluralDisplayName: "derivativeAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDerivativeAsset,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGatedByReviewConclusion = defineLink({
  apiName: "gatedByReviewConclusion",
  one: {
    object: objDerivativeAsset,
    metadata: {
      apiName: "reviewConclusions",
      displayName: "reviewConclusions",
      pluralDisplayName: "reviewConclusions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewConclusion,
    metadata: {
      apiName: "gatedAsset",
      displayName: "gatedAsset",
      pluralDisplayName: "gatedAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "publicDomainColorizationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "publicDomainColorizationGovernedRecords",
      displayName: "publicDomainColorizationGovernedRecords",
      pluralDisplayName: "publicDomainColorizationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaWork,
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
  apiName: "publicDomainColorizationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "publicDomainColorizationDomainItems",
      displayName: "publicDomainColorizationDomainItems",
      pluralDisplayName: "publicDomainColorizationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaWork,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestSourceMaterial = defineCreateObjectAction({
  objectType: objMediaWork,
  apiName: "ingest-source-material",
  displayName: "Ingest Source Material",
  description: "Ingest legally sourced public-domain audiovisual material into the ontology, creating a MediaWork record with source provenance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    workType: reqStr(),
    originalYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRightsScreening = defineCreateObjectAction({
  objectType: objRightsScreening,
  apiName: "submit-rights-screening",
  displayName: "Submit Rights Screening",
  description: "Submit a per-jurisdiction rights screening request to copyright.etzhayyim.com for a media work.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    screeningStatus: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProvenanceEvidence = defineCreateObjectAction({
  objectType: objProvenanceBundle,
  apiName: "record-provenance-evidence",
  displayName: "Record Provenance Evidence",
  description: "Record jurisdiction-specific public-domain evidence into a provenance bundle linked to a media work.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    evidenceType: reqStr(),
    evidenceUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignReviewConclusion = defineCreateObjectAction({
  objectType: objReviewConclusion,
  apiName: "sign-review-conclusion",
  displayName: "Sign Review Conclusion",
  description: "Have a human reviewer sign a jurisdiction-specific public-domain conclusion, gating derivative publication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerId: reqStr(),
    jurisdiction: reqStr(),
    conclusion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishDerivativeAsset = defineCreateObjectAction({
  objectType: objDerivativeAsset,
  apiName: "publish-derivative-asset",
  displayName: "Publish Derivative Asset",
  description: "Publish a colorized or restored derivative asset with a machine-readable notice, contingent on a signed review conclusion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetUri: reqStr(),
    publicationNotice: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
