import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRightsRecord {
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    holderName: {
      displayName: 'HolderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isExclusive: {
      displayName: 'IsExclusive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rightsType: {
      displayName: 'RightsType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    territoryCode: {
      displayName: 'TerritoryCode';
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
   * Creates a new rights record and links it to the parent production project.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holderName: ActionParam.PrimitiveType<'string'>;

    readonly isExclusive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rightsType: ActionParam.PrimitiveType<'string'>;

    readonly territoryCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new rights record and links it to the parent production project.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRightsRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRightsRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new rights record and links it to the parent production project.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} holderName
 * @param {ActionParam.PrimitiveType<"boolean">} [isExclusive]
 * @param {ActionParam.PrimitiveType<"string">} rightsType
 * @param {ActionParam.PrimitiveType<"string">} [territoryCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRightsRecord extends ActionDefinition<registerRightsRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRightsRecord';
    description: 'Creates a new rights record and links it to the parent production project.';
    displayName: 'Register Rights Record';
    modifiedEntities: {
      RightsRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRightsRecord.ParamsDefinition;
    rid: 'ri.action.register-rights-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-rights-record';

    signatures: registerRightsRecord.Signatures;
  };
  apiName: 'registerRightsRecord';
  type: 'action';
  unsanitizedApiName: 'register-rights-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRightsRecord: registerRightsRecord = {
  apiName: 'registerRightsRecord',
  type: 'action',
  unsanitizedApiName: 'register-rights-record',
  osdkMetadata: $osdkMetadata,
};
