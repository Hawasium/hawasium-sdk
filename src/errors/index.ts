export type HawasiumErrorCode =
  | 'INVARIANT_VIOLATION'
  | 'CONFIGURATION_ERROR'
  | 'INVALID_ARGUMENT'
  | 'UNSUPPORTED'
  | 'TRANSPORT_ERROR';

export interface HawasiumErrorDetails {
  readonly [key: string]: unknown;
}

export class HawasiumError extends Error {
  public readonly code: HawasiumErrorCode;
  public readonly details?: HawasiumErrorDetails;

  public constructor(
    code: HawasiumErrorCode,
    message: string,
    options?: { readonly cause?: unknown; readonly details?: HawasiumErrorDetails }
  ) {
    super(message, { cause: options?.cause });
    this.name = 'HawasiumError';
    this.code = code;
    if (options?.details !== undefined) {
      this.details = options.details;
    }
  }
}

export class HawasiumInvariantError extends HawasiumError {
  public constructor(message: string, options?: { readonly cause?: unknown }) {
    super('INVARIANT_VIOLATION', message, options);
    this.name = 'HawasiumInvariantError';
  }
}

export class HawasiumConfigurationError extends HawasiumError {
  public constructor(message: string, options?: { readonly cause?: unknown }) {
    super('CONFIGURATION_ERROR', message, options);
    this.name = 'HawasiumConfigurationError';
  }
}

export class HawasiumInvalidArgumentError extends HawasiumError {
  public constructor(message: string, options?: { readonly cause?: unknown }) {
    super('INVALID_ARGUMENT', message, options);
    this.name = 'HawasiumInvalidArgumentError';
  }
}

export class HawasiumUnsupportedError extends HawasiumError {
  public constructor(message: string, options?: { readonly cause?: unknown }) {
    super('UNSUPPORTED', message, options);
    this.name = 'HawasiumUnsupportedError';
  }
}

export class HawasiumTransportError extends HawasiumError {
  public constructor(message: string, options?: { readonly cause?: unknown }) {
    super('TRANSPORT_ERROR', message, options);
    this.name = 'HawasiumTransportError';
  }
}
