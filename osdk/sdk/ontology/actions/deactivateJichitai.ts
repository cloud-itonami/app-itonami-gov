import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateJichitai {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jichitaiLevel: {
      displayName: 'JichitaiLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jichitaiName: {
      displayName: 'JichitaiName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jichitaiRomaji: {
      displayName: 'JichitaiRomaji';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    populationEstimate: {
      displayName: 'PopulationEstimate';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Marks a municipality as inactive in the public registry, setting isActive to false and recording the deactivation event.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jichitaiLevel: ActionParam.PrimitiveType<'string'>;

    readonly jichitaiName: ActionParam.PrimitiveType<'string'>;

    readonly jichitaiRomaji: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly populationEstimate?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a municipality as inactive in the public registry, setting isActive to false and recording the deactivation event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateJichitai.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateJichitai.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a municipality as inactive in the public registry, setting isActive to false and recording the deactivation event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} jichitaiLevel
 * @param {ActionParam.PrimitiveType<"string">} jichitaiName
 * @param {ActionParam.PrimitiveType<"string">} jichitaiRomaji
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} [populationEstimate]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateJichitai extends ActionDefinition<deactivateJichitai.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateJichitai';
    description: 'Marks a municipality as inactive in the public registry, setting isActive to false and recording the deactivation event.';
    displayName: 'Deactivate Municipality';
    modifiedEntities: {
      Jichitai: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateJichitai.ParamsDefinition;
    rid: 'ri.action.deactivate-jichitai';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-jichitai';

    signatures: deactivateJichitai.Signatures;
  };
  apiName: 'deactivateJichitai';
  type: 'action';
  unsanitizedApiName: 'deactivate-jichitai';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateJichitai: deactivateJichitai = {
  apiName: 'deactivateJichitai',
  type: 'action',
  unsanitizedApiName: 'deactivate-jichitai',
  osdkMetadata: $osdkMetadata,
};
