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
    appointmentDate: {
      displayName: 'AppointmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    isServing: {
      displayName: 'IsServing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    koumuinName: {
      displayName: 'KoumuinName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    koumuinRole: {
      displayName: 'KoumuinRole';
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
   * Assigns a public official to a government agency by creating the kikanHasKoumuin link and recording the assignment in the registry.
   */
  export interface Params {
    readonly appointmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isServing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly koumuinName: ActionParam.PrimitiveType<'string'>;

    readonly koumuinRole: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a public official to a government agency by creating the kikanHasKoumuin link and recording the assignment in the registry.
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
 * Assigns a public official to a government agency by creating the kikanHasKoumuin link and recording the assignment in the registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} appointmentDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isServing]
 * @param {ActionParam.PrimitiveType<"string">} koumuinName
 * @param {ActionParam.PrimitiveType<"string">} koumuinRole
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignKoumuinToKikan extends ActionDefinition<assignKoumuinToKikan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignKoumuinToKikan';
    description: 'Assigns a public official to a government agency by creating the kikanHasKoumuin link and recording the assignment in the registry.';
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
