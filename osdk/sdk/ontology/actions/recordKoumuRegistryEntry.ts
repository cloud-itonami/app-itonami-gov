import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordKoumuRegistryEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entryActorId: {
      displayName: 'EntryActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryPayloadHash: {
      displayName: 'EntryPayloadHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    entryTimestamp: {
      displayName: 'EntryTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entryType: {
      displayName: 'EntryType';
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
   * Append an immutable audit entry for a registry change.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryActorId: ActionParam.PrimitiveType<'string'>;

    readonly entryPayloadHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly entryTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly entryType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append an immutable audit entry for a registry change.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordKoumuRegistryEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordKoumuRegistryEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append an immutable audit entry for a registry change.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryActorId
 * @param {ActionParam.PrimitiveType<"string">} [entryPayloadHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} entryTimestamp
 * @param {ActionParam.PrimitiveType<"string">} entryType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordKoumuRegistryEntry extends ActionDefinition<recordKoumuRegistryEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordKoumuRegistryEntry';
    description: 'Append an immutable audit entry for a registry change.';
    displayName: 'Record Registry Entry';
    modifiedEntities: {
      KoumuRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordKoumuRegistryEntry.ParamsDefinition;
    rid: 'ri.action.record-koumu-registry-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-koumu-registry-entry';

    signatures: recordKoumuRegistryEntry.Signatures;
  };
  apiName: 'recordKoumuRegistryEntry';
  type: 'action';
  unsanitizedApiName: 'record-koumu-registry-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordKoumuRegistryEntry: recordKoumuRegistryEntry = {
  apiName: 'recordKoumuRegistryEntry',
  type: 'action',
  unsanitizedApiName: 'record-koumu-registry-entry',
  osdkMetadata: $osdkMetadata,
};
