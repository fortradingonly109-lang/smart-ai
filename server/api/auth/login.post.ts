import { getUser } from '../../utils/db';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { username, password, twoFactorCode } = body;

  const user = getUser(username);

  if (!user || user.password !== password) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' });
  }

  // 2FA Check for Admin
  if (user.role === 'admin') {
    if (!twoFactorCode) {
      return { require2fa: true };
    }
    if (twoFactorCode !== '123456') {
      throw createError({ statusCode: 401, statusMessage: 'Invalid Security Code' });
    }
  }

  // Set simple session cookie
  setCookie(event, 'auth_user', user.username, { maxAge: 86400 });

  return { user };
});
