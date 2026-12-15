import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FieldOperation } from './FieldOperation.js';
import type { YieldMeasurement } from './YieldMeasurement.js';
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

export namespace PlantationBlock {
  export type PropertyKeys =
    | 'areaHectares'
    | 'blockId'
    | 'createdAt'
    | 'cropType'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastSurveyedAt'
    | 'soilGrade'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operations: FieldOperation.ObjectSet;
    readonly yieldRecords: YieldMeasurement.ObjectSet;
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
     *   display name: 'BlockId'
     */
    readonly blockId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CropType'
     */
    readonly cropType: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSurveyedAt'
     */
    readonly lastSurveyedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SoilGrade'
     */
    readonly soilGrade: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PlantationBlock, PlantationBlock.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlantationBlock.Props = keyof PlantationBlock.Props,
  > = $Osdk.Instance<PlantationBlock, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlantationBlock.Props = keyof PlantationBlock.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PlantationBlock extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PlantationBlock';
  primaryKeyApiName: 'blockId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PlantationBlock.ObjectSet;
    props: PlantationBlock.Props;
    linksType: PlantationBlock.Links;
    strictProps: PlantationBlock.StrictProps;
    requiredProps: 'blockId';
    apiName: 'PlantationBlock';
    description: 'A geographic parcel of a beverage-crop plantation (coffee, tea, cacao, yerba mate) managed under the operations coordinator.';
    displayName: 'Plantation Block';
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
      operations: $ObjectMetadata.Link<FieldOperation, true>;
      yieldRecords: $ObjectMetadata.Link<YieldMeasurement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'blockId';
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
       *   display name: 'BlockId'
       */
      blockId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CropType'
       */
      cropType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSurveyedAt'
       */
      lastSurveyedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SoilGrade'
       */
      soilGrade: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PlantationBlock';
    status: 'ACTIVE';
    titleProperty: 'blockId';
    type: 'object';
    visibility: undefined;
  };
}

export const PlantationBlock = {
  type: 'object',
  apiName: 'PlantationBlock',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'blockId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PlantationBlock',
  },
} satisfies PlantationBlock & { internalDoNotUseMetadata: { rid: string } } as PlantationBlock;
