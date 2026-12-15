import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestSourceMaterial {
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
    isIngested: {
      displayName: 'IsIngested';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originalYear: {
      displayName: 'OriginalYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceMaterialUrl: {
      displayName: 'SourceMaterialUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
    workType: {
      displayName: 'WorkType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Legally ingest source material for a media work, marking it as available for the restoration and colorization pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isIngested?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originalYear: ActionParam.PrimitiveType<'integer'>;

    readonly sourceMaterialUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workType: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Legally ingest source material for a media work, marking it as available for the restoration and colorization pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestSourceMaterial.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestSourceMaterial.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Legally ingest source material for a media work, marking it as available for the restoration and colorization pipeline.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isIngested]
 * @param {ActionParam.PrimitiveType<"integer">} originalYear
 * @param {ActionParam.PrimitiveType<"string">} [sourceMaterialUrl]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workType
 */
export interface ingestSourceMaterial extends ActionDefinition<ingestSourceMaterial.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestSourceMaterial';
    description: 'Legally ingest source material for a media work, marking it as available for the restoration and colorization pipeline.';
    displayName: 'Ingest Source Material';
    modifiedEntities: {
      MediaWork: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestSourceMaterial.ParamsDefinition;
    rid: 'ri.action.ingest-source-material';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-source-material';

    signatures: ingestSourceMaterial.Signatures;
  };
  apiName: 'ingestSourceMaterial';
  type: 'action';
  unsanitizedApiName: 'ingest-source-material';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestSourceMaterial: ingestSourceMaterial = {
  apiName: 'ingestSourceMaterial',
  type: 'action',
  unsanitizedApiName: 'ingest-source-material',
  osdkMetadata: $osdkMetadata,
};
