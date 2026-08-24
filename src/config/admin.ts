export const CONTACT_ADMIN_PASSWORD = 'lifeline-counsel';
export const CONTACT_ADMIN_SESSION_KEY = 'lc_contact_admin';

export const isContactAdminAuthenticated = (): boolean =>
  sessionStorage.getItem(CONTACT_ADMIN_SESSION_KEY) === 'true';

export const authenticateContactAdmin = (password: string): boolean => {
  if (password === CONTACT_ADMIN_PASSWORD) {
    sessionStorage.setItem(CONTACT_ADMIN_SESSION_KEY, 'true');
    return true;
  }
  return false;
};

export const logoutContactAdmin = (): void => {
  sessionStorage.removeItem(CONTACT_ADMIN_SESSION_KEY);
};
