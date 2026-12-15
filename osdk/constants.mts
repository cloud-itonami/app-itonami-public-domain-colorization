export const REPO_FULL_NAME = "cloud-itonami/app-itonami-public-domain-colorization" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-public-domain-coloriza-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.publicdomaincolorization" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPublicDomainColorization" as const;
export const ONTOLOGY_DISPLAY_NAME = "Public Domain Colorization Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking restored and colorized public-domain audiovisual works through provenance, rights screening, review, and derivative publication pipelines." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/public-domain-colorization-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MediaWork": "entityId",
  "ProvenanceBundle": "entityId",
  "RightsScreening": "entityId",
  "ColorizationRun": "entityId",
  "ReviewConclusion": "entityId",
  "DerivativeAsset": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-source-material": {
    "objectType": "MediaWork",
    "primaryKey": "entityId"
  },
  "record-provenance-evidence": {
    "objectType": "ProvenanceBundle",
    "primaryKey": "entityId"
  },
  "submit-rights-screening": {
    "objectType": "RightsScreening",
    "primaryKey": "entityId"
  },
  "sign-review-conclusion": {
    "objectType": "ReviewConclusion",
    "primaryKey": "entityId"
  },
  "publish-derivative-asset": {
    "objectType": "DerivativeAsset",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
