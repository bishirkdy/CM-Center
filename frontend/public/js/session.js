document.getElementById('cmLogout')?.addEventListener('click',async()=>{
  try { await cmStorage.flush(); }
  catch { alert('Changes could not be saved. Keep this page open and contact the administrator.'); return; }
  const token=sessionStorage.getItem(CM_TOKEN_KEY);
  try{const res=await fetch(CM_API+'/api/auth/logout',{method:'POST',headers:{Authorization:'Bearer '+token,'X-CM-Client':'v252'}});if(!res.ok&&res.status!==401)throw Error('Logout failed');}
  catch{alert('Could not revoke server session. Local sign-in will be cleared; server session expires automatically.');}
  finally{sessionStorage.removeItem(CM_TOKEN_KEY);location.replace('/login.html');}
});
