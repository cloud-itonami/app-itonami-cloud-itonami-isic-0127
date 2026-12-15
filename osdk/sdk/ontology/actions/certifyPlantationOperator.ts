import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyPlantationOperator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    certifiedSince: {
      displayName: 'CertifiedSince';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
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
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roleType: {
      displayName: 'RoleType';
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
   * Register or renew certification for a human or robotic operator authorized to execute field operations.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly certifiedSince: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly roleType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register or renew certification for a human or robotic operator authorized to execute field operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyPlantationOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyPlantationOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register or renew certification for a human or robotic operator authorized to execute field operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} certifiedSince
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"string">} roleType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyPlantationOperator extends ActionDefinition<certifyPlantationOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyPlantationOperator';
    description: 'Register or renew certification for a human or robotic operator authorized to execute field operations.';
    displayName: 'Certify Plantation Operator';
    modifiedEntities: {
      PlantationOperator: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyPlantationOperator.ParamsDefinition;
    rid: 'ri.action.certify-plantation-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-plantation-operator';

    signatures: certifyPlantationOperator.Signatures;
  };
  apiName: 'certifyPlantationOperator';
  type: 'action';
  unsanitizedApiName: 'certify-plantation-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyPlantationOperator: certifyPlantationOperator = {
  apiName: 'certifyPlantationOperator',
  type: 'action',
  unsanitizedApiName: 'certify-plantation-operator',
  osdkMetadata: $osdkMetadata,
};
