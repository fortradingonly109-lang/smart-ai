import { readDb, writeDb, getUser, updateUser } from '../../utils/db';
import { v4 as uuidv4 } from 'uuid';

export default defineEventHandler(async (event) => {
  const username = getCookie(event, 'auth_user');
  const admin = getUser(username || '');
  
  if (!admin || admin.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden' });
  }

  const body = await readBody(event);
  const { transactionId, action } = body; // action: 'approve' | 'reject'

  const db = readDb();
  
  // Find user and transaction
  let targetUser: any = null;
  let targetTxIndex = -1;

  for (const u of db.users) {
    const idx = u.transactions.findIndex((t: any) => t.id === transactionId);
    if (idx !== -1) {
      targetUser = u;
      targetTxIndex = idx;
      break;
    }
  }

  if (!targetUser) throw createError({ statusCode: 404, statusMessage: 'Transaction not found' });

  const tx = targetUser.transactions[targetTxIndex];
  tx.status = action === 'approve' ? 'approved' : 'rejected';

  // Business Logic
  if (action === 'approve') {
    if (tx.type === 'fee') {
      targetUser.status = 'active';
    } else if (tx.type === 'deposit') {
      // Create Investment
      const newInv = {
        id: uuidv4(),
        planId: tx.planId || 'custom',
        amount: tx.amount,
        startDate: new Date().toISOString(),
        status: 'active'
      };
      targetUser.investments.push(newInv);
      // Optional: Add to balance immediately or wait for earnings?
      // Usually "deposit" means balance topup OR direct plan purchase.
      // Based on flow, it's plan purchase. So we just add investment.
    }
  } else if (action === 'reject') {
    if (tx.type === 'fee') {
      targetUser.status = 'new'; // Reset so they can try again
    }
  }

  // Save
  // We need to write back the modified user to DB
  // Since we modified targetUser (reference from db object), we just need to save db.
  writeDb(db);

  return { success: true };
});
