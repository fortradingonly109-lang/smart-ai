import fs from 'node:fs';
import path from 'node:path';

const DB_PATH = path.resolve(process.cwd(), 'data/db.json');

export const readDb = () => {
  if (!fs.existsSync(DB_PATH)) {
    return { users: [], plans: [], testimonials: [] };
  }
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
};

export const writeDb = (data: any) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

export const getUser = (username: string) => {
  const db = readDb();
  return db.users.find((u: any) => u.username === username);
};

export const createUser = (user: any) => {
  const db = readDb();
  if (getUser(user.username)) {
    throw new Error('User already exists');
  }
  db.users.push(user);
  writeDb(db);
  return user;
};

export const updateUser = (id: string, updates: any) => {
  const db = readDb();
  const index = db.users.findIndex((u: any) => u.id === id);
  if (index !== -1) {
    db.users[index] = { ...db.users[index], ...updates };
    writeDb(db);
    return db.users[index];
  }
  return null;
};
