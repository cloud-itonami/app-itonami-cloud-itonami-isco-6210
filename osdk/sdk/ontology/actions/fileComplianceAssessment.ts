import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileComplianceAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessmentType: {
      displayName: 'AssessmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceId: {
      displayName: 'ComplianceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findings: {
      displayName: 'Findings';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    remediationRequired: {
      displayName: 'RemediationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    standId: {
      displayName: 'StandId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Files an environmental-compliance assessment against a forest stand.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentType: ActionParam.PrimitiveType<'string'>;

    readonly complianceId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findings: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly remediationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly standId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Files an environmental-compliance assessment against a forest stand.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileComplianceAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileComplianceAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Files an environmental-compliance assessment against a forest stand.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"string">} assessmentType
 * @param {ActionParam.PrimitiveType<"string">} complianceId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findings
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [remediationRequired]
 * @param {ActionParam.PrimitiveType<"string">} [standId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} violationCount
 */
export interface fileComplianceAssessment extends ActionDefinition<fileComplianceAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileComplianceAssessment';
    description: 'Files an environmental-compliance assessment against a forest stand.';
    displayName: 'File Compliance Assessment';
    modifiedEntities: {
      EnvironmentalCompliance: {
        created: true;
        modified: false;
      };
    };
    parameters: fileComplianceAssessment.ParamsDefinition;
    rid: 'ri.action.file-compliance-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-compliance-assessment';

    signatures: fileComplianceAssessment.Signatures;
  };
  apiName: 'fileComplianceAssessment';
  type: 'action';
  unsanitizedApiName: 'file-compliance-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileComplianceAssessment: fileComplianceAssessment = {
  apiName: 'fileComplianceAssessment',
  type: 'action',
  unsanitizedApiName: 'file-compliance-assessment',
  osdkMetadata: $osdkMetadata,
};
