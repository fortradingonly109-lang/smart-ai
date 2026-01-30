import { readDb, getUser, updateUser } from '../../utils/db';

export default defineEventHandler((event) => {
  const username = getCookie(event, 'auth_user');
  const admin = getUser(username || '');
  
  if (!admin || admin.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden' });
  }

  const db = readDb();
  
  // Aggregate all transactions from all users
  const transactions = db.users.flatMap((u: any) => 
    u.transactions.map((t: any) => ({ ...t, username: u.username, userId: u.id }))
  ).filter((t: any) => t.status === 'pending');

  return {
    users: db.users,
    transactions
  };
});
