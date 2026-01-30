import { createUser, getUser } from '../../utils/db';
import { v4 as uuidv4 } from 'uuid';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { username, password } = body;

  if (!username || !password) {
    throw createError({ statusCode: 400, statusMessage: 'Username and password required' });
  }

  try {
    const user = createUser({
      id: uuidv4(),
      username,
      password, // In real app, hash this!
      role: 'user',
      balance: 0,
      status: 'new', // Default status: needs to pay $50
      investments: [],
      transactions: []
    });

    // Set simple session cookie
    setCookie(event, 'auth_user', user.username, { maxAge: 86400 });

    return { user };
  } catch (error: any) {
    throw createError({ statusCode: 400, statusMessage: error.message });
  }
});
