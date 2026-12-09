// Error con código HTTP. Se lanza con throw y lo responde errorHandler.
export class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}
