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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-jsic-4113 under ADR-2608130100 and ADR-0093.",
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

export const objProductionProject = defineObject({
  apiName: "ProductionProject",
  displayName: "Production Project",
  pluralDisplayName: "Production Projects",
  description: "A single animation production project tracked end-to-end from planning through delivery, owned by the studio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    jsicCode: str(),
    status: str(),
    budgetYen: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimationCut = defineObject({
  apiName: "AnimationCut",
  displayName: "Animation Cut",
  pluralDisplayName: "Animation Cuts",
  description: "A single cut (shot) within a production project, containing layered animation data and timing information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cutNumber: int(),
    durationSeconds: dbl(),
    layerCount: int(),
    isLocked: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRightsRecord = defineObject({
  apiName: "RightsRecord",
  displayName: "Rights Record",
  pluralDisplayName: "Rights Records",
  description: "A rights and licensing record associated with a production project, covering IP ownership, music licensing, and distribution rights.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rightsType: str(),
    holderName: str(),
    expiresAt: ts(),
    isExclusive: bool(),
    territoryCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryManifest = defineObject({
  apiName: "DeliveryManifest",
  displayName: "Delivery Manifest",
  pluralDisplayName: "Delivery Manifests",
  description: "A delivery manifest documenting the final output package sent to a distributor or broadcaster.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestVersion: str(),
    totalRuntimeMinutes: dbl(),
    codecProfile: str(),
    isApproved: bool(),
    deliveredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStudioActor = defineObject({
  apiName: "StudioActor",
  displayName: "Studio Actor",
  pluralDisplayName: "Studio Actors",
  description: "An individual actor, animator, or crew member registered in the studio's production roster.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    roleCategory: str(),
    hourlyRateYen: dbl(),
    isActive: bool(),
    joinedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionGovernor = defineObject({
  apiName: "ProductionGovernor",
  displayName: "Production Governor",
  pluralDisplayName: "Production Governors",
  description: "The governance entity that enforces production rules, quality gates, and audit-ledger compliance for the studio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    auditLedgerEnabled: bool(),
    qualityGateThreshold: dbl(),
    lastAuditAt: ts(),
    roboticsEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsCut = defineLink({
  apiName: "projectContainsCut",
  one: {
    object: objProductionProject,
    metadata: {
      apiName: "cuts",
      displayName: "cuts",
      pluralDisplayName: "cuts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimationCut,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasRightsRecord = defineLink({
  apiName: "projectHasRightsRecord",
  one: {
    object: objProductionProject,
    metadata: {
      apiName: "rightsRecords",
      displayName: "rightsRecords",
      pluralDisplayName: "rightsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRightsRecord,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectDeliversManifest = defineLink({
  apiName: "projectDeliversManifest",
  one: {
    object: objProductionProject,
    metadata: {
      apiName: "deliveryManifests",
      displayName: "deliveryManifests",
      pluralDisplayName: "deliveryManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryManifest,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCutAssignedToActor = defineLink({
  apiName: "cutAssignedToActor",
  one: {
    object: objAnimationCut,
    metadata: {
      apiName: "assignedActors",
      displayName: "assignedActors",
      pluralDisplayName: "assignedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudioActor,
    metadata: {
      apiName: "parentCut",
      displayName: "parentCut",
      pluralDisplayName: "parentCut",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesProject = defineLink({
  apiName: "governorOverseesProject",
  one: {
    object: objProductionGovernor,
    metadata: {
      apiName: "overseenProjects",
      displayName: "overseenProjects",
      pluralDisplayName: "overseenProjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionProject,
    metadata: {
      apiName: "governingEntity",
      displayName: "governingEntity",
      pluralDisplayName: "governingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveProductionCut = defineCreateObjectAction({
  objectType: objAnimationCut,
  apiName: "approve-production-cut",
  displayName: "Approve Production Cut",
  description: "Locks a cut for further processing and records the approval in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cutNumber: reqInt(),
    durationSeconds: reqDbl(),
    layerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRightsRecord = defineCreateObjectAction({
  objectType: objRightsRecord,
  apiName: "register-rights-record",
  displayName: "Register Rights Record",
  description: "Creates a new rights record and links it to the parent production project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rightsType: reqStr(),
    holderName: reqStr(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeDeliveryManifest = defineCreateObjectAction({
  objectType: objDeliveryManifest,
  apiName: "finalize-delivery-manifest",
  displayName: "Finalize Delivery Manifest",
  description: "Marks the delivery manifest as approved and records the delivery timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestVersion: reqStr(),
    totalRuntimeMinutes: reqDbl(),
    codecProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollStudioActor = defineCreateObjectAction({
  objectType: objStudioActor,
  apiName: "enroll-studio-actor",
  displayName: "Enroll Studio Actor",
  description: "Adds a new actor or crew member to the studio roster with role and compensation details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    roleCategory: reqStr(),
    hourlyRateYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunProductionAudit = defineCreateObjectAction({
  objectType: objProductionGovernor,
  apiName: "run-production-audit",
  displayName: "Run Production Audit",
  description: "Triggers a full audit of all active projects under this governor and updates the last audit timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    auditLedgerEnabled: reqBool(),
    qualityGateThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
