(async()=>{
  const token=sessionStorage.getItem(CM_TOKEN_KEY);
  if(!token||!CM_API){location.replace('/login.html');return;}
  try{
    const response=await fetch(CM_API+'/api/auth/session',{headers:{Authorization:'Bearer '+token,'X-CM-Client':'v252'}});
    if(response.status===401){sessionStorage.removeItem(CM_TOKEN_KEY);location.replace('/login.html');return;}
    if(!response.ok)throw Error('Cannot validate session');
    location.replace('/app.html');
  }catch{document.getElementById('status').textContent='Cannot reach the backend. Check server configuration and reload.';}
})();
