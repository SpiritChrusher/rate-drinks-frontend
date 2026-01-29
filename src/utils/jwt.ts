// src/utils/jwt.ts

export function parseJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join('')
    );
    const payload = JSON.parse(jsonPayload);
    if ('isAdmin' in payload) {
      payload.isAdmin = payload.isAdmin === true || payload.isAdmin === 'True';
    }
    return payload;
  } catch {
    return null;
  }
}
