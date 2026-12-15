import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignKoumuinToKikan {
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
    ninmuEndAt: {
      displayName: 'NinmuEndAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ninmuKikanId: {
      displayName: 'NinmuKikanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ninmuStartAt: {
      displayName: 'NinmuStartAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shokumu: {
      displayName: 'Shokumu';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shokumuRomaji: {
      displayName: 'ShokumuRomaji';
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
   * Link a public official to their governing agency.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ninmuEndAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ninmuKikanId: ActionParam.PrimitiveType<'string'>;

    readonly ninmuStartAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shokumu: ActionParam.PrimitiveType<'string'>;

    readonly shokumuRomaji: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Link a public official to their governing agency.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignKoumuinToKikan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignKoumuinToKikan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Link a public official to their governing agency.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ninmuEndAt]
 * @param {ActionParam.PrimitiveType<"string">} ninmuKikanId
 * @param {ActionParam.PrimitiveType<"timestamp">} [ninmuStartAt]
 * @param {ActionParam.PrimitiveType<"string">} shokumu
 * @param {ActionParam.PrimitiveType<"string">} shokumuRomaji
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignKoumuinToKikan extends ActionDefinition<assignKoumuinToKikan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignKoumuinToKikan';
    description: 'Link a public official to their governing agency.';
    displayName: 'Assign Official to Agency';
    modifiedEntities: {
      Koumuin: {
        created: true;
        modified: false;
      };
    };
    parameters: assignKoumuinToKikan.ParamsDefinition;
    rid: 'ri.action.assign-koumuin-to-kikan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-koumuin-to-kikan';

    signatures: assignKoumuinToKikan.Signatures;
  };
  apiName: 'assignKoumuinToKikan';
  type: 'action';
  unsanitizedApiName: 'assign-koumuin-to-kikan';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignKoumuinToKikan: assignKoumuinToKikan = {
  apiName: 'assignKoumuinToKikan',
  type: 'action',
  unsanitizedApiName: 'assign-koumuin-to-kikan',
  osdkMetadata: $osdkMetadata,
};
