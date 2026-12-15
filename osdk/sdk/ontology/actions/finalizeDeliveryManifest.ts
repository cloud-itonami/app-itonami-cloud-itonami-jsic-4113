import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeDeliveryManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    codecProfile: {
      displayName: 'CodecProfile';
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
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: true;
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestVersion: {
      displayName: 'ManifestVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalRuntimeMinutes: {
      displayName: 'TotalRuntimeMinutes';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Marks the delivery manifest as approved and records the delivery timestamp.
   */
  export interface Params {
    readonly codecProfile: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestVersion: ActionParam.PrimitiveType<'string'>;

    readonly totalRuntimeMinutes: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks the delivery manifest as approved and records the delivery timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeDeliveryManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeDeliveryManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks the delivery manifest as approved and records the delivery timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} codecProfile
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveredAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} manifestVersion
 * @param {ActionParam.PrimitiveType<"double">} totalRuntimeMinutes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeDeliveryManifest extends ActionDefinition<finalizeDeliveryManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeDeliveryManifest';
    description: 'Marks the delivery manifest as approved and records the delivery timestamp.';
    displayName: 'Finalize Delivery Manifest';
    modifiedEntities: {
      DeliveryManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeDeliveryManifest.ParamsDefinition;
    rid: 'ri.action.finalize-delivery-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-delivery-manifest';

    signatures: finalizeDeliveryManifest.Signatures;
  };
  apiName: 'finalizeDeliveryManifest';
  type: 'action';
  unsanitizedApiName: 'finalize-delivery-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeDeliveryManifest: finalizeDeliveryManifest = {
  apiName: 'finalizeDeliveryManifest',
  type: 'action',
  unsanitizedApiName: 'finalize-delivery-manifest',
  osdkMetadata: $osdkMetadata,
};
