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
  description: "Common governed interface for cloud-itonami/app-itonami-public-domain-colorization under ADR-2608130100 and ADR-0093.",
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

export const objMediaWork = defineObject({
  apiName: "MediaWork",
  displayName: "Media Work",
  pluralDisplayName: "Media Works",
  description: "A public-domain audiovisual work (film, animation, newsreel, short film, silent film, trailer, or related stills) eligible for restoration and colorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    workType: str(),
    originalYear: int(),
    sourceMaterialUrl: str(),
    isIngested: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceBundle = defineObject({
  apiName: "ProvenanceBundle",
  displayName: "Provenance Bundle",
  pluralDisplayName: "Provenance Bundles",
  description: "A recorded bundle of provenance evidence documenting the origin, custody chain, and legal history of a media work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provenanceNarrative: str(),
    evidenceCount: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRightsScreening = defineObject({
  apiName: "RightsScreening",
  displayName: "Rights Screening",
  pluralDisplayName: "Rights Screenings",
  description: "A per-jurisdiction rights screening record delegated to the copyright screening service, capturing territory-specific public-domain conclusions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    conclusion: str(),
    screenedAt: ts(),
    isPublishable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColorizationRun = defineObject({
  apiName: "ColorizationRun",
  displayName: "Colorization Run",
  pluralDisplayName: "Colorization Runs",
  description: "A compute execution record for frame restoration and colorization of a media work, tracking pipeline variables and output assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runVariables: str(),
    frameCount: int(),
    startedAt: ts(),
    completedAt: ts(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewConclusion = defineObject({
  apiName: "ReviewConclusion",
  displayName: "Review Conclusion",
  pluralDisplayName: "Review Conclusions",
  description: "A human reviewer's jurisdiction-specific public-domain conclusion that gates publication of a media work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerId: str(),
    jurisdiction: str(),
    conclusionText: str(),
    signedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDerivativeAsset = defineObject({
  apiName: "DerivativeAsset",
  displayName: "Derivative Asset",
  pluralDisplayName: "Derivative Assets",
  description: "A colorized or restored derivative output asset released with a machine-readable notice separating source public-domain evidence from new restoration contribution rights.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetType: str(),
    outputUrl: str(),
    noticeText: str(),
    targetLanguage: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkRequiresReviewConclusion = defineLink({
  apiName: "requiresReviewConclusion",
  one: {
    object: objRightsScreening,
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
      apiName: "screeningRecord",
      displayName: "screeningRecord",
      pluralDisplayName: "screeningRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGeneratesDerivativeAsset = defineLink({
  apiName: "generatesDerivativeAsset",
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

export const actionIngestSourceMaterial = defineCreateObjectAction({
  objectType: objMediaWork,
  apiName: "ingest-source-material",
  displayName: "Ingest Source Material",
  description: "Legally ingest source material for a media work, marking it as available for the restoration and colorization pipeline.",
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

export const actionRecordProvenanceEvidence = defineCreateObjectAction({
  objectType: objProvenanceBundle,
  apiName: "record-provenance-evidence",
  displayName: "Record Provenance Evidence",
  description: "Attach a new evidence item to a provenance bundle, incrementing the evidence count and updating the provenance narrative.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    provenanceNarrative: reqStr(),
    evidenceCount: reqInt(),
    isVerified: reqBool(),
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
  description: "Delegate a per-jurisdiction rights screening request to the copyright screening service and record the initial screening outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    conclusion: reqStr(),
    screenedAt: reqTs(),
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
  description: "Record a human reviewer's jurisdiction-specific public-domain conclusion, gating publication for the associated rights screening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerId: reqStr(),
    jurisdiction: reqStr(),
    conclusionText: reqStr(),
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
  description: "Release a colorized or restored derivative asset with its machine-readable notice, contingent on approved review conclusions for all target jurisdictions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetType: reqStr(),
    outputUrl: reqStr(),
    noticeText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
