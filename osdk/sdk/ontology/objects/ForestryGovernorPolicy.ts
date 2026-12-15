import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace ForestryGovernorPolicy {
  export type PropertyKeys =
    | 'active'
    | 'appliesToTaskType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateLevel'
    | 'governanceStatus'
    | 'lastModifiedAt'
    | 'policyId'
    | 'policyName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly gatedTasks: RobotTaskAssignment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Active'
     */
    readonly active: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AppliesToTaskType'
     */
    readonly appliesToTaskType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GateLevel'
     */
    readonly gateLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PolicyName'
     */
    readonly policyName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ForestryGovernorPolicy, ForestryGovernorPolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForestryGovernorPolicy.Props = keyof ForestryGovernorPolicy.Props,
  > = $Osdk.Instance<ForestryGovernorPolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForestryGovernorPolicy.Props = keyof ForestryGovernorPolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForestryGovernorPolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForestryGovernorPolicy';
  primaryKeyApiName: 'policyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForestryGovernorPolicy.ObjectSet;
    props: ForestryGovernorPolicy.Props;
    linksType: ForestryGovernorPolicy.Links;
    strictProps: ForestryGovernorPolicy.StrictProps;
    requiredProps: 'policyId';
    apiName: 'ForestryGovernorPolicy';
    description: 'A policy rule within the Forestry Governor that determines whether an action requires human sign-off or can proceed autonomously.';
    displayName: 'Forestry Governor Policy';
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
      gatedTasks: $ObjectMetadata.Link<RobotTaskAssignment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'policyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Active'
       */
      active: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AppliesToTaskType'
       */
      appliesToTaskType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GateLevel'
       */
      gateLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyName'
       */
      policyName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ForestryGovernorPolicy';
    status: 'ACTIVE';
    titleProperty: 'policyId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForestryGovernorPolicy = {
  type: 'object',
  apiName: 'ForestryGovernorPolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'policyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForestryGovernorPolicy',
  },
} satisfies ForestryGovernorPolicy & { internalDoNotUseMetadata: { rid: string } } as ForestryGovernorPolicy;
