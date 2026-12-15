import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPlantationBlock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    blockId: {
      displayName: 'BlockId';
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
    cropType: {
      displayName: 'CropType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSurveyedAt: {
      displayName: 'LastSurveyedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    soilGrade: {
      displayName: 'SoilGrade';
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
   * Create a new plantation block record with crop type, area, and soil grade for a beverage-crop growing operation.
   */
  export interface Params {
    readonly areaHectares: ActionParam.PrimitiveType<'double'>;

    readonly blockId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cropType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSurveyedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly soilGrade: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new plantation block record with crop type, area, and soil grade for a beverage-crop growing operation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPlantationBlock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPlantationBlock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new plantation block record with crop type, area, and soil grade for a beverage-crop growing operation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaHectares
 * @param {ActionParam.PrimitiveType<"string">} blockId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cropType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSurveyedAt]
 * @param {ActionParam.PrimitiveType<"string">} soilGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPlantationBlock extends ActionDefinition<registerPlantationBlock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPlantationBlock';
    description: 'Create a new plantation block record with crop type, area, and soil grade for a beverage-crop growing operation.';
    displayName: 'Register Plantation Block';
    modifiedEntities: {
      PlantationBlock: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPlantationBlock.ParamsDefinition;
    rid: 'ri.action.register-plantation-block';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-plantation-block';

    signatures: registerPlantationBlock.Signatures;
  };
  apiName: 'registerPlantationBlock';
  type: 'action';
  unsanitizedApiName: 'register-plantation-block';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPlantationBlock: registerPlantationBlock = {
  apiName: 'registerPlantationBlock',
  type: 'action',
  unsanitizedApiName: 'register-plantation-block',
  osdkMetadata: $osdkMetadata,
};
