import { getUser, updateUser } from '../../utils/db';
import { v4 as uuidv4 } from 'uuid';

export default defineEventHandler(async (event) => {
  const username = getCookie(event, 'auth_user');
  if (!username) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });

  const body = await readBody(event);
  const { type, amount, method, details, proof, planId } = body;

  const user = getUser(username);
  if (!user) throw createError({ statusCode: 404, statusMessage: 'User not found' });

  const transaction = {
    id: uuidv4(),
    type,
    amount,
    method,
    details,
    proof, // Base64 string
    status: 'pending',
    date: new Date().toISOString(),
    planId: planId || null
  };

  const updates: any = {
    transactions: [...user.transactions, transaction]
  };

  if (type === 'fee') {
    updates.status = 'pending_fee';
  }

  updateUser(user.id, updates);

  return { transaction };
});
