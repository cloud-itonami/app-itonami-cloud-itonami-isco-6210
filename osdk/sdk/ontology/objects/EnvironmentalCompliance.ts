import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ForestryStand } from './ForestryStand.js';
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

export namespace EnvironmentalCompliance {
  export type PropertyKeys =
    | 'assessedAt'
    | 'assessmentType'
    | 'complianceId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'findings'
    | 'governanceStatus'
    | 'remediationRequired'
    | 'standId'
    | 'updatedAt'
    | 'validationDigest'
    | 'violationCount';

  export interface Links {
    readonly assessedStand: $SingleLinkAccessor<ForestryStand>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessedAt'
     */
    readonly assessedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssessmentType'
     */
    readonly assessmentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceId'
     */
    readonly complianceId: $PropType['string'];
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
     *   display name: 'Findings'
     */
    readonly findings: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RemediationRequired'
     */
    readonly remediationRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandId'
     */
    readonly standId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ViolationCount'
     */
    readonly violationCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EnvironmentalCompliance, EnvironmentalCompliance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnvironmentalCompliance.Props = keyof EnvironmentalCompliance.Props,
  > = $Osdk.Instance<EnvironmentalCompliance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnvironmentalCompliance.Props = keyof EnvironmentalCompliance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EnvironmentalCompliance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EnvironmentalCompliance';
  primaryKeyApiName: 'complianceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EnvironmentalCompliance.ObjectSet;
    props: EnvironmentalCompliance.Props;
    linksType: EnvironmentalCompliance.Links;
    strictProps: EnvironmentalCompliance.StrictProps;
    requiredProps: 'complianceId';
    apiName: 'EnvironmentalCompliance';
    description: 'An environmental-compliance assessment tied to a stand or operation, ensuring ecological obligations are met.';
    displayName: 'Environmental Compliance';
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
      assessedStand: $ObjectMetadata.Link<ForestryStand, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'complianceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessedAt'
       */
      assessedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessmentType'
       */
      assessmentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceId'
       */
      complianceId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'Findings'
       */
      findings: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RemediationRequired'
       */
      remediationRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandId'
       */
      standId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ViolationCount'
       */
      violationCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.EnvironmentalCompliance';
    status: 'ACTIVE';
    titleProperty: 'complianceId';
    type: 'object';
    visibility: undefined;
  };
}

export const EnvironmentalCompliance = {
  type: 'object',
  apiName: 'EnvironmentalCompliance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'complianceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EnvironmentalCompliance',
  },
} satisfies EnvironmentalCompliance & { internalDoNotUseMetadata: { rid: string } } as EnvironmentalCompliance;
