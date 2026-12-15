import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logYieldMeasurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockId: {
      displayName: 'BlockId';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rainfallMm: {
      displayName: 'RainfallMm';
      multiplicity: false;
      nullable: true;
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
    yieldKgPerHectare: {
      displayName: 'YieldKgPerHectare';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Record a post-harvest yield measurement including kilograms per hectare, quality grade, and rainfall data.
   */
  export interface Params {
    readonly blockId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly measurementId: ActionParam.PrimitiveType<'string'>;

    readonly qualityGrade: ActionParam.PrimitiveType<'string'>;

    readonly rainfallMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldKgPerHectare: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a post-harvest yield measurement including kilograms per hectare, quality grade, and rainfall data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logYieldMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logYieldMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a post-harvest yield measurement including kilograms per hectare, quality grade, and rainfall data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [blockId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredAt
 * @param {ActionParam.PrimitiveType<"string">} measurementId
 * @param {ActionParam.PrimitiveType<"string">} qualityGrade
 * @param {ActionParam.PrimitiveType<"double">} [rainfallMm]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldKgPerHectare
 */
export interface logYieldMeasurement extends ActionDefinition<logYieldMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logYieldMeasurement';
    description: 'Record a post-harvest yield measurement including kilograms per hectare, quality grade, and rainfall data.';
    displayName: 'Log Yield Measurement';
    modifiedEntities: {
      YieldMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: logYieldMeasurement.ParamsDefinition;
    rid: 'ri.action.log-yield-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-yield-measurement';

    signatures: logYieldMeasurement.Signatures;
  };
  apiName: 'logYieldMeasurement';
  type: 'action';
  unsanitizedApiName: 'log-yield-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const logYieldMeasurement: logYieldMeasurement = {
  apiName: 'logYieldMeasurement',
  type: 'action',
  unsanitizedApiName: 'log-yield-measurement',
  osdkMetadata: $osdkMetadata,
};
