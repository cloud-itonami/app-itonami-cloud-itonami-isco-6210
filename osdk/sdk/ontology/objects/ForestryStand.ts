import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FellingOperation } from './FellingOperation.js';
import type { EnvironmentalCompliance } from './EnvironmentalCompliance.js';
import type { RobotTaskAssignment } from './RobotTaskAssignment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ForestryStand {
  export type PropertyKeys =
    | 'areaHectares'
    | 'createdAt'
    | 'dominantSpecies'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastSurveyedAt'
    | 'standId'
    | 'standName'
    | 'surveyComplete'
    | 'taskId'
    | 'terrainClass'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly complianceAssessments: EnvironmentalCompliance.ObjectSet;
    readonly fellingOperations: FellingOperation.ObjectSet;
    readonly targetStand: $SingleLinkAccessor<RobotTaskAssignment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AreaHectares'
     */
    readonly areaHectares: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DominantSpecies'
     */
    readonly dominantSpecies: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSurveyedAt'
     */
    readonly lastSurveyedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandId'
     */
    readonly standId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StandName'
     */
    readonly standName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyComplete'
     */
    readonly surveyComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskId'
     */
    readonly taskId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TerrainClass'
     */
    readonly terrainClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ForestryStand, ForestryStand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForestryStand.Props = keyof ForestryStand.Props,
  > = $Osdk.Instance<ForestryStand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForestryStand.Props = keyof ForestryStand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForestryStand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForestryStand';
  primaryKeyApiName: 'standId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForestryStand.ObjectSet;
    props: ForestryStand.Props;
    linksType: ForestryStand.Links;
    strictProps: ForestryStand.StrictProps;
    requiredProps: 'standId';
    apiName: 'ForestryStand';
    description: 'A surveyed forest stand managed by the operator, containing tree inventory and terrain data used for felling and replanting planning.';
    displayName: 'Forestry Stand';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      complianceAssessments: $ObjectMetadata.Link<EnvironmentalCompliance, true>;
      fellingOperations: $ObjectMetadata.Link<FellingOperation, true>;
      targetStand: $ObjectMetadata.Link<RobotTaskAssignment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'standId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AreaHectares'
       */
      areaHectares: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DominantSpecies'
       */
      dominantSpecies: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSurveyedAt'
       */
      lastSurveyedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandId'
       */
      standId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandName'
       */
      standName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyComplete'
       */
      surveyComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskId'
       */
      taskId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TerrainClass'
       */
      terrainClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ForestryStand';
    status: 'ACTIVE';
    titleProperty: 'standId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForestryStand = {
  type: 'object',
  apiName: 'ForestryStand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'standId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForestryStand',
  },
} satisfies ForestryStand & { internalDoNotUseMetadata: { rid: string } } as ForestryStand;
