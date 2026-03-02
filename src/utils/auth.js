// ── InsureNow Auth & Data Store ───────────────────────────────────────────────
// All data lives in localStorage as JSON. Pure frontend — no backend needed.

const USERS_KEY   = 'insurenow_users';
const SESSION_KEY = 'insurenow_session';

export const getAllUsers = () => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; }
  catch { return {}; }
};

const saveAllUsers = (u) => localStorage.setItem(USERS_KEY, JSON.stringify(u));

// ── Auth ──────────────────────────────────────────────────────────────────────
export const registerUser = (name, email, phone, password) => {
  const users = getAllUsers();
  if (users[email]) return { success: false, error: 'This email is already registered.' };
  users[email] = {
    name, email, phone, password,
    createdAt: new Date().toISOString(),
    plans: [], claims: [],
  };
  saveAllUsers(users);
  return { success: true };
};

export const loginUser = (email, password) => {
  const users = getAllUsers();
  const user  = users[email];
  if (!user)                    return { success: false, error: 'No account found with this email.' };
  if (user.password !== password) return { success: false, error: 'Incorrect password. Try again.' };
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email, name: user.name }));
  return { success: true, user };
};

export const logoutUser  = () => localStorage.removeItem(SESSION_KEY);

export const getSession  = () => {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
  catch { return null; }
};

// ── User Data ─────────────────────────────────────────────────────────────────
export const getUserData = (email) => getAllUsers()[email] || null;

export const addPlanToUser = (email, plan) => {
  const users = getAllUsers();
  if (!users[email]) return;
  users[email].plans.push({
    ...plan,
    id: `PLN-${Date.now()}`,
    purchasedAt: new Date().toISOString(),
    status: 'Active',
  });
  saveAllUsers(users);
};

export const addClaimToUser = (email, claim) => {
  const users = getAllUsers();
  if (!users[email]) return;
  users[email].claims.push({
    ...claim,
    id: `CLM-${Date.now()}`,
    raisedAt: new Date().toISOString(),
    status: 'Under Review',
  });
  saveAllUsers(users);
};
