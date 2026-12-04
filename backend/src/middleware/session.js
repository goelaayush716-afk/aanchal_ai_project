export function sessionMiddleware(req, _res, next) {
  const raw = req.header('x-session-id');
  const cleaned =
    typeof raw === 'string' && /^[a-zA-Z0-9_-]{6,80}$/.test(raw.trim())
      ? raw.trim()
      : 'guest-default';

  req.sessionId = cleaned;
  next();
}
