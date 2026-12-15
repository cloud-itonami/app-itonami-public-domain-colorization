import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitRightsScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conclusion: {
      displayName: 'Conclusion';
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
    isPublishable: {
      displayName: 'IsPublishable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screenedAt: {
      displayName: 'ScreenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Delegate a per-jurisdiction rights screening request to the copyright screening service and record the initial screening outcome.
   */
  export interface Params {
    readonly conclusion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublishable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly screenedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Delegate a per-jurisdiction rights screening request to the copyright screening service and record the initial screening outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitRightsScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitRightsScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Delegate a per-jurisdiction rights screening request to the copyright screening service and record the initial screening outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} conclusion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublishable]
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} screenedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitRightsScreening extends ActionDefinition<submitRightsScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitRightsScreening';
    description: 'Delegate a per-jurisdiction rights screening request to the copyright screening service and record the initial screening outcome.';
    displayName: 'Submit Rights Screening';
    modifiedEntities: {
      RightsScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: submitRightsScreening.ParamsDefinition;
    rid: 'ri.action.submit-rights-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-rights-screening';

    signatures: submitRightsScreening.Signatures;
  };
  apiName: 'submitRightsScreening';
  type: 'action';
  unsanitizedApiName: 'submit-rights-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitRightsScreening: submitRightsScreening = {
  apiName: 'submitRightsScreening',
  type: 'action',
  unsanitizedApiName: 'submit-rights-screening',
  osdkMetadata: $osdkMetadata,
};
