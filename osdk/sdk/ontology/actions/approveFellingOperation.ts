import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveFellingOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedVolumeCubicMeters: {
      displayName: 'EstimatedVolumeCubicMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    humanSignOffBy: {
      displayName: 'HumanSignOffBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    standId: {
      displayName: 'StandId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetSpecies: {
      displayName: 'TargetSpecies';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Human sign-off action that approves a safety-critical felling operation after governor gating.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedVolumeCubicMeters: ActionParam.PrimitiveType<'double'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly humanSignOffBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly standId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetSpecies: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Human sign-off action that approves a safety-critical felling operation after governor gating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveFellingOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveFellingOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human sign-off action that approves a safety-critical felling operation after governor gating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedVolumeCubicMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} [humanSignOffBy]
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"string">} [standId]
 * @param {ActionParam.PrimitiveType<"string">} targetSpecies
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveFellingOperation extends ActionDefinition<approveFellingOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveFellingOperation';
    description: 'Human sign-off action that approves a safety-critical felling operation after governor gating.';
    displayName: 'Approve Felling Operation';
    modifiedEntities: {
      FellingOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveFellingOperation.ParamsDefinition;
    rid: 'ri.action.approve-felling-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-felling-operation';

    signatures: approveFellingOperation.Signatures;
  };
  apiName: 'approveFellingOperation';
  type: 'action';
  unsanitizedApiName: 'approve-felling-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveFellingOperation: approveFellingOperation = {
  apiName: 'approveFellingOperation',
  type: 'action',
  unsanitizedApiName: 'approve-felling-operation',
  osdkMetadata: $osdkMetadata,
};
