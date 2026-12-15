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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6210 under ADR-2608130100 and ADR-0093.",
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

export const objForestryStand = defineObject({
  apiName: "ForestryStand",
  displayName: "Forestry Stand",
  pluralDisplayName: "Forestry Stands",
  description: "A surveyed forest stand managed by the operator, containing tree inventory and terrain data used for felling and replanting planning.",
  primaryKeyPropertyApiName: "standId",
  titlePropertyApiName: "standId",
  implementsInterfaces: interfaceMapping,
  properties: {
    standId: str(),
    standName: str(),
    areaHectares: dbl(),
    dominantSpecies: str(),
    terrainClass: str(),
    lastSurveyedAt: ts(),
    surveyComplete: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFellingOperation = defineObject({
  apiName: "FellingOperation",
  displayName: "Felling Operation",
  pluralDisplayName: "Felling Operations",
  description: "A planned or executed felling event within a stand, gated by the Forestry Governor and requiring human sign-off for safety-critical actions.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    targetSpecies: str(),
    estimatedVolumeCubicMeters: dbl(),
    riskLevel: str(),
    governorApproved: bool(),
    humanSignOffBy: str(),
    executedAt: ts(),
    standId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestRecord = defineObject({
  apiName: "HarvestRecord",
  displayName: "Harvest Record",
  pluralDisplayName: "Harvest Records",
  description: "An auditable record of timber harvested from a stand, retained by the operator rather than held in a closed SaaS.",
  primaryKeyPropertyApiName: "harvestId",
  titlePropertyApiName: "harvestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    harvestId: str(),
    totalVolumeCubicMeters: dbl(),
    speciesBreakdown: str(),
    qualityGrade: str(),
    complianceVerified: bool(),
    recordedAt: ts(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnvironmentalCompliance = defineObject({
  apiName: "EnvironmentalCompliance",
  displayName: "Environmental Compliance",
  pluralDisplayName: "Environmental Compliances",
  description: "An environmental-compliance assessment tied to a stand or operation, ensuring ecological obligations are met.",
  primaryKeyPropertyApiName: "complianceId",
  titlePropertyApiName: "complianceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    complianceId: str(),
    assessmentType: str(),
    findings: str(),
    violationCount: int(),
    remediationRequired: bool(),
    assessedAt: ts(),
    standId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotTaskAssignment = defineObject({
  apiName: "RobotTaskAssignment",
  displayName: "Robot Task Assignment",
  pluralDisplayName: "Robot Task Assignments",
  description: "An assignment of a specific task to the forestry robot, proposed by the actor and gated by the governor before dispatch.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskType: str(),
    robotId: str(),
    priority: int(),
    dispatched: bool(),
    governorGateStatus: str(),
    assignedAt: ts(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForestryGovernorPolicy = defineObject({
  apiName: "ForestryGovernorPolicy",
  displayName: "Forestry Governor Policy",
  pluralDisplayName: "Forestry Governor Policys",
  description: "A policy rule within the Forestry Governor that determines whether an action requires human sign-off or can proceed autonomously.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    gateLevel: str(),
    appliesToTaskType: str(),
    active: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStandContainsFellingOperation = defineLink({
  apiName: "standContainsFellingOperation",
  one: {
    object: objForestryStand,
    metadata: {
      apiName: "fellingOperations",
      displayName: "fellingOperations",
      pluralDisplayName: "fellingOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFellingOperation,
    metadata: {
      apiName: "parentStand",
      displayName: "parentStand",
      pluralDisplayName: "parentStand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "standId",
});

export const linkFellingOperationYieldsHarvest = defineLink({
  apiName: "fellingOperationYieldsHarvest",
  one: {
    object: objFellingOperation,
    metadata: {
      apiName: "harvestRecords",
      displayName: "harvestRecords",
      pluralDisplayName: "harvestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRecord,
    metadata: {
      apiName: "sourceOperation",
      displayName: "sourceOperation",
      pluralDisplayName: "sourceOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkStandSubjectToCompliance = defineLink({
  apiName: "standSubjectToCompliance",
  one: {
    object: objForestryStand,
    metadata: {
      apiName: "complianceAssessments",
      displayName: "complianceAssessments",
      pluralDisplayName: "complianceAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnvironmentalCompliance,
    metadata: {
      apiName: "assessedStand",
      displayName: "assessedStand",
      pluralDisplayName: "assessedStand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "standId",
});

export const linkRobotTaskAssignedToStand = defineLink({
  apiName: "robotTaskAssignedToStand",
  one: {
    object: objRobotTaskAssignment,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestryStand,
    metadata: {
      apiName: "targetStand",
      displayName: "targetStand",
      pluralDisplayName: "targetStand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkGovernorPolicyGatesTask = defineLink({
  apiName: "governorPolicyGatesTask",
  one: {
    object: objForestryGovernorPolicy,
    metadata: {
      apiName: "gatedTasks",
      displayName: "gatedTasks",
      pluralDisplayName: "gatedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotTaskAssignment,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const actionApproveFellingOperation = defineCreateObjectAction({
  objectType: objFellingOperation,
  apiName: "approve-felling-operation",
  displayName: "Approve Felling Operation",
  description: "Human sign-off action that approves a safety-critical felling operation after governor gating.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    targetSpecies: reqStr(),
    estimatedVolumeCubicMeters: reqDbl(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotTask = defineCreateObjectAction({
  objectType: objRobotTaskAssignment,
  apiName: "dispatch-robot-task",
  displayName: "Dispatch Robot Task",
  description: "Dispatches an approved robot task to the forestry robot for execution.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskType: reqStr(),
    robotId: reqStr(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHarvest = defineCreateObjectAction({
  objectType: objHarvestRecord,
  apiName: "record-harvest",
  displayName: "Record Harvest",
  description: "Records the timber volume and quality from a completed felling operation.",
  status: "active",
  parameterConfiguration: {
    harvestId: reqStr(),
    totalVolumeCubicMeters: reqDbl(),
    speciesBreakdown: reqStr(),
    qualityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileComplianceAssessment = defineCreateObjectAction({
  objectType: objEnvironmentalCompliance,
  apiName: "file-compliance-assessment",
  displayName: "File Compliance Assessment",
  description: "Files an environmental-compliance assessment against a forest stand.",
  status: "active",
  parameterConfiguration: {
    complianceId: reqStr(),
    assessmentType: reqStr(),
    findings: reqStr(),
    violationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objForestryGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Modifies a governor policy rule to change gate levels or task-type applicability.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    gateLevel: reqStr(),
    appliesToTaskType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
