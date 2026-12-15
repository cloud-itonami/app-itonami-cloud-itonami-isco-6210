import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHarvest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceVerified: {
      displayName: 'ComplianceVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    harvestId: {
      displayName: 'HarvestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    speciesBreakdown: {
      displayName: 'SpeciesBreakdown';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalVolumeCubicMeters: {
      displayName: 'TotalVolumeCubicMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Records the timber volume and quality from a completed felling operation.
   */
  export interface Params {
    readonly complianceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestId: ActionParam.PrimitiveType<'string'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityGrade: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly speciesBreakdown: ActionParam.PrimitiveType<'string'>;

    readonly totalVolumeCubicMeters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the timber volume and quality from a completed felling operation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHarvest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHarvest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the timber volume and quality from a completed felling operation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} harvestId
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} qualityGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} speciesBreakdown
 * @param {ActionParam.PrimitiveType<"double">} totalVolumeCubicMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHarvest extends ActionDefinition<recordHarvest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHarvest';
    description: 'Records the timber volume and quality from a completed felling operation.';
    displayName: 'Record Harvest';
    modifiedEntities: {
      HarvestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHarvest.ParamsDefinition;
    rid: 'ri.action.record-harvest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-harvest';

    signatures: recordHarvest.Signatures;
  };
  apiName: 'recordHarvest';
  type: 'action';
  unsanitizedApiName: 'record-harvest';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHarvest: recordHarvest = {
  apiName: 'recordHarvest',
  type: 'action',
  unsanitizedApiName: 'record-harvest',
  osdkMetadata: $osdkMetadata,
};
