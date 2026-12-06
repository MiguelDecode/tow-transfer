import type { NextFunction, Request, Response } from "express";

// Any route that does not exist.
export function notFoundHandler(_req: Request, res: Response) {
  res.status(404).json({ error: "Not found" });
}

// Express recognises an error handler by its four parameters.
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
) {
  const status =
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number"
      ? error.status
      : 500;

  // Client errors raised by Express itself (malformed JSON, body too large...).
  if (status >= 400 && status < 500) {
    const message =
      status === 413
        ? "Payload too large"
        : status === 400
          ? "Invalid JSON"
          : "Invalid request";
    res.status(status).json({ error: message });
    return;
  }

  // Anything else is our fault: it is logged, but the details are not sent to the client.
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
}
