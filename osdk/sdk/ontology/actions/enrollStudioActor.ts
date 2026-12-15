import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollStudioActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hourlyRateYen: {
      displayName: 'HourlyRateYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    joinedAt: {
      displayName: 'JoinedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    roleCategory: {
      displayName: 'RoleCategory';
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
   * Adds a new actor or crew member to the studio roster with role and compensation details.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hourlyRateYen: ActionParam.PrimitiveType<'double'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly joinedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly roleCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new actor or crew member to the studio roster with role and compensation details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollStudioActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollStudioActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new actor or crew member to the studio roster with role and compensation details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hourlyRateYen
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinedAt]
 * @param {ActionParam.PrimitiveType<"string">} roleCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollStudioActor extends ActionDefinition<enrollStudioActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollStudioActor';
    description: 'Adds a new actor or crew member to the studio roster with role and compensation details.';
    displayName: 'Enroll Studio Actor';
    modifiedEntities: {
      StudioActor: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollStudioActor.ParamsDefinition;
    rid: 'ri.action.enroll-studio-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-studio-actor';

    signatures: enrollStudioActor.Signatures;
  };
  apiName: 'enrollStudioActor';
  type: 'action';
  unsanitizedApiName: 'enroll-studio-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollStudioActor: enrollStudioActor = {
  apiName: 'enrollStudioActor',
  type: 'action',
  unsanitizedApiName: 'enroll-studio-actor',
  osdkMetadata: $osdkMetadata,
};
