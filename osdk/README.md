<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gov — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-v1`
- **Display Name**: Public Agency Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `govPublicRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `govPublicRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Kikan` (PK: `entityId`) — A registered government agency (kikan) such as a ministry or bureau, representing the organizational fact of its existence in the public registry.
- `Koumuin` (PK: `entityId`) — A public official (koumuin) assigned to a government agency, representing the organizational fact of personnel assignment.
- `Jichitai` (PK: `entityId`) — A registered municipality (jichitai) such as a prefecture, city, town, or village in the public administrative ledger.
- `KoumuService` (PK: `entityId`) — An administrative service (koumu service) provided by a government agency, describing the scope and type of public service offered.
- `KoumuCoverage` (PK: `entityId`) — A coverage record mapping which administrative services are available in which municipalities, tracking geographic service reach.
- `KoumuRegistryEntry` (PK: `entityId`) — An immutable registry entry recording a governance action (registration, deactivation, assignment) in the public administrative ledger.
