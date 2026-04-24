export function jsonSyntaxErrorHandler(err, req, res, next) {
  if (err instanceof SyntaxError && err.status === 400) {
    return res.status(400).json({
      success: false,
      data: null,
      meta: null,
      error: { message: "Invalid JSON body" },
    });
  }
  next(err);
}
