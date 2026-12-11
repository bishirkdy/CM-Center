/* Resolve the signed-in staff account before the original scripts start. */
const cmAuth = (() => {
  const token = sessionStorage.getItem(CM_TOKEN_KEY);
  const roleKey = 'cm-v252-role', profileKey = 'cm-v252-profile';
  let user = {
    username: '',
    role: sessionStorage.getItem(roleKey) || '',
    profileId: sessionStorage.getItem(profileKey) || null
  };
  const ready = (async () => {
    if (!token || !CM_API) return;
    try {
      const response = await fetch(CM_API + '/api/auth/session', {
        headers: {Authorization: 'Bearer ' + token, 'X-CM-Client': 'v252'}
      });
      if (response.status === 401) {
        sessionStorage.removeItem(CM_TOKEN_KEY);
        location.replace('/login.html');
        return;
      }
      if (!response.ok) throw new Error('Cannot validate session');
      user = await response.json();
      // Sessions created before staff roles existed must sign in again so the
      // server can issue a role-bound session.
      if (!user.role) {
        sessionStorage.removeItem(CM_TOKEN_KEY);
        location.replace('/login.html');
        return;
      }
      sessionStorage.setItem(roleKey, user.role);
      sessionStorage.setItem(profileKey, user.profileId || '');
    } catch { /* storage.js reports connection failures. */ }
  })();
  return {ready, get user() { return user; }};
})();
const cmRole = () => (cmAuth.user && cmAuth.user.role) || sessionStorage.getItem('cm-v252-role') || '';
const cmProfileId = () => (cmAuth.user && cmAuth.user.profileId) || sessionStorage.getItem('cm-v252-profile') || null;
const cmCan = (...roles) => roles.includes(cmRole());
const cmIsAdmin = () => cmRole() === 'admin';
window.cmRole = cmRole;
window.cmProfileId = cmProfileId;
window.cmCan = cmCan;
window.cmIsAdmin = cmIsAdmin;
