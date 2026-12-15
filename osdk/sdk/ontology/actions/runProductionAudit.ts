import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runProductionAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerEnabled: {
      displayName: 'AuditLedgerEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAuditAt: {
      displayName: 'LastAuditAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    qualityGateThreshold: {
      displayName: 'QualityGateThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    roboticsEnabled: {
      displayName: 'RoboticsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Triggers a full audit of all active projects under this governor and updates the last audit timestamp.
   */
  export interface Params {
    readonly auditLedgerEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly qualityGateThreshold: ActionParam.PrimitiveType<'double'>;

    readonly roboticsEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a full audit of all active projects under this governor and updates the last audit timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runProductionAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runProductionAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a full audit of all active projects under this governor and updates the last audit timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} auditLedgerEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditAt]
 * @param {ActionParam.PrimitiveType<"double">} qualityGateThreshold
 * @param {ActionParam.PrimitiveType<"boolean">} [roboticsEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runProductionAudit extends ActionDefinition<runProductionAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runProductionAudit';
    description: 'Triggers a full audit of all active projects under this governor and updates the last audit timestamp.';
    displayName: 'Run Production Audit';
    modifiedEntities: {
      ProductionGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: runProductionAudit.ParamsDefinition;
    rid: 'ri.action.run-production-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-production-audit';

    signatures: runProductionAudit.Signatures;
  };
  apiName: 'runProductionAudit';
  type: 'action';
  unsanitizedApiName: 'run-production-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const runProductionAudit: runProductionAudit = {
  apiName: 'runProductionAudit',
  type: 'action',
  unsanitizedApiName: 'run-production-audit',
  osdkMetadata: $osdkMetadata,
};
