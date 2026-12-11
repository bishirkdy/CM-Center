const form=document.querySelector('#login'), msg=document.querySelector('#message'), button=form.querySelector('button');
form.addEventListener('submit',async event=>{
  event.preventDefault();msg.textContent='';
  if(!CM_API){msg.textContent='Configure the deployed backend URL in js/config.js.';return;}
  button.disabled=true;
  try{
    const res=await fetch(CM_API+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json','X-CM-Client':'v252'},body:JSON.stringify({username:form.elements.username.value,password:form.elements.password.value})});
    const data=await res.json();
    if(!res.ok)throw new Error(data.error||'Login failed');
    sessionStorage.setItem(CM_TOKEN_KEY,data.token);
    sessionStorage.setItem('cm-v252-role',data.role||'');
    sessionStorage.setItem('cm-v252-profile',data.profileId||'');
    location.replace('/app.html');
  }catch(error){msg.textContent=error.message==='Failed to fetch'?'Cannot reach backend. Check server and allowed frontend origin.':error.message;}finally{button.disabled=false;form.elements.password.value='';}
});
