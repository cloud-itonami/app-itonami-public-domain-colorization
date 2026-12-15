import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishDerivativeAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetType: {
      displayName: 'AssetType';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    noticeText: {
      displayName: 'NoticeText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outputUrl: {
      displayName: 'OutputUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetLanguage: {
      displayName: 'TargetLanguage';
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
   * Release a colorized or restored derivative asset with its machine-readable notice, contingent on approved review conclusions for all target jurisdictions.
   */
  export interface Params {
    readonly assetType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly noticeText: ActionParam.PrimitiveType<'string'>;

    readonly outputUrl: ActionParam.PrimitiveType<'string'>;

    readonly targetLanguage?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Release a colorized or restored derivative asset with its machine-readable notice, contingent on approved review conclusions for all target jurisdictions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishDerivativeAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishDerivativeAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Release a colorized or restored derivative asset with its machine-readable notice, contingent on approved review conclusions for all target jurisdictions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} noticeText
 * @param {ActionParam.PrimitiveType<"string">} outputUrl
 * @param {ActionParam.PrimitiveType<"string">} [targetLanguage]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishDerivativeAsset extends ActionDefinition<publishDerivativeAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishDerivativeAsset';
    description: 'Release a colorized or restored derivative asset with its machine-readable notice, contingent on approved review conclusions for all target jurisdictions.';
    displayName: 'Publish Derivative Asset';
    modifiedEntities: {
      DerivativeAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: publishDerivativeAsset.ParamsDefinition;
    rid: 'ri.action.publish-derivative-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-derivative-asset';

    signatures: publishDerivativeAsset.Signatures;
  };
  apiName: 'publishDerivativeAsset';
  type: 'action';
  unsanitizedApiName: 'publish-derivative-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishDerivativeAsset: publishDerivativeAsset = {
  apiName: 'publishDerivativeAsset',
  type: 'action',
  unsanitizedApiName: 'publish-derivative-asset',
  osdkMetadata: $osdkMetadata,
};
