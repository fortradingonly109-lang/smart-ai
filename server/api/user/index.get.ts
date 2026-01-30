import { getUser } from '../../utils/db';

export default defineEventHandler((event) => {
  const username = getCookie(event, 'auth_user');
  if (!username) {
    throw createError({ statusCode: 401, statusMessage: 'Not authenticated' });
  }
  const user = getUser(username);
  if (!user) {
     deleteCookie(event, 'auth_user'); // Invalid user
     throw createError({ statusCode: 401, statusMessage: 'User not found' });
  }
  return { user };
});
