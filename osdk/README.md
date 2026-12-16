<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-public-domain-colorization — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-public-domain-coloriza-v1`
- **Display Name**: Public Domain Colorization Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `publicDomainColorizationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `publicDomainColorizationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MediaWork` (PK: `entityId`) — A public-domain audiovisual work (film, animation, newsreel, short film, silent film, trailer, or related still) eligible for colorization and restoration.
- `ProvenanceBundle` (PK: `entityId`) — A machine-readable evidence package recording the public-domain status of a media work across jurisdictions.
- `RightsScreening` (PK: `entityId`) — A per-jurisdiction rights screening record delegated to copyright.etzhayyim.com, determining whether a work is publishable in a given territory.
- `ColorizationRun` (PK: `entityId`) — An execution of the colorization and restoration pipeline for a specific media work, tracking processing state and quality metrics.
- `DerivativeAsset` (PK: `entityId`) — A published colorized or restored derivative output, released with a machine-readable notice separating source public-domain evidence from new restoration contribution rights.
- `ReviewConclusion` (PK: `entityId`) — A human reviewer's jurisdiction-specific public-domain conclusion, required before any derivative asset can be published.
