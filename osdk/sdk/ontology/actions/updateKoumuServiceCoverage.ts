import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateKoumuServiceCoverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coverageEndAt: {
      displayName: 'CoverageEndAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    coverageNotes: {
      displayName: 'CoverageNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coverageStartAt: {
      displayName: 'CoverageStartAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    coverageStatus: {
      displayName: 'CoverageStatus';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Update the coverage status or scope of a public service.
   */
  export interface Params {
    readonly coverageEndAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly coverageNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly coverageStartAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly coverageStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the coverage status or scope of a public service.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateKoumuServiceCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateKoumuServiceCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the coverage status or scope of a public service.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} coverageEndAt
 * @param {ActionParam.PrimitiveType<"string">} [coverageNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} coverageStartAt
 * @param {ActionParam.PrimitiveType<"string">} coverageStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateKoumuServiceCoverage extends ActionDefinition<updateKoumuServiceCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateKoumuServiceCoverage';
    description: 'Update the coverage status or scope of a public service.';
    displayName: 'Update Service Coverage';
    modifiedEntities: {
      KoumuCoverage: {
        created: true;
        modified: false;
      };
    };
    parameters: updateKoumuServiceCoverage.ParamsDefinition;
    rid: 'ri.action.update-koumu-service-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-koumu-service-coverage';

    signatures: updateKoumuServiceCoverage.Signatures;
  };
  apiName: 'updateKoumuServiceCoverage';
  type: 'action';
  unsanitizedApiName: 'update-koumu-service-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateKoumuServiceCoverage: updateKoumuServiceCoverage = {
  apiName: 'updateKoumuServiceCoverage',
  type: 'action',
  unsanitizedApiName: 'update-koumu-service-coverage',
  osdkMetadata: $osdkMetadata,
};
