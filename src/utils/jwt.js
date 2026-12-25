// Demo-only secret: anything shipped to the browser is visible to the user.
const SECRET = 'search-and-find-demo-secret';
const TOKEN_TTL_SECONDS = 60 * 60; // 1 hour

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function bytesToBase64url(bytes) {
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64urlToBytes(value) {
  const base64 = value
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .padEnd(Math.ceil(value.length / 4) * 4, '=');
  return Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
}

function encodeJson(obj) {
  return bytesToBase64url(encoder.encode(JSON.stringify(obj)));
}

function getSigningKey() {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

// Returns "header.payload.signature".
export async function createToken(user) {
  const iat = Math.floor(Date.now() / 1000);
  const header = encodeJson({ alg: 'HS256', typ: 'JWT' });
  const payload = encodeJson({
    sub: user.id,
    name: user.name,
    email: user.email,
    iat,
    exp: iat + TOKEN_TTL_SECONDS,
  });
  const data = `${header}.${payload}`;
  const signature = await crypto.subtle.sign('HMAC', await getSigningKey(), encoder.encode(data));
  return `${data}.${bytesToBase64url(new Uint8Array(signature))}`;
}

// Returns the payload claims if the signature is valid and not expired, otherwise null.
export async function verifyToken(token) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [header, payload, signature] = parts;
  try {
    const valid = await crypto.subtle.verify(
      'HMAC',
      await getSigningKey(),
      base64urlToBytes(signature),
      encoder.encode(`${header}.${payload}`)
    );
    if (!valid) return null;

    const claims = JSON.parse(decoder.decode(base64urlToBytes(payload)));
    if (!claims.exp || claims.exp * 1000 <= Date.now()) return null;
    return claims;
  } catch {
    return null;
  }
}
