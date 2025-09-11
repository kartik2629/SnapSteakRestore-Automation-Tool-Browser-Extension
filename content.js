(function(){
  const FORM=/requests\/new\?co=true&ticket_form_id=149423/;
  const SUCCESS=/\/p\/success\?ticket_form_id=149423/;
  const F_USERNAME='request_custom_fields_24281229';
  const F_EMAIL='request_custom_fields_24335325';
  const F_PHONE='request_custom_fields_24369716';
  const F_FRIEND='request_custom_fields_24369736';
  const SUBMIT='input[type="submit"],button[type="submit"]';

  window.addEventListener('load',()=>{
    chrome.storage.sync.get(['username','email','phone','friends','running'],data=>{
      if(!data.running)return;
      let friends=[...(data.friends||[])];
      if(!friends.length){chrome.storage.sync.set({running:false});return;}
      if(FORM.test(location.href)){
        const f=friends.shift();
        chrome.storage.sync.set({friends},()=>fillForm(data,f));
      }else if(SUCCESS.test(location.href)){
        chrome.runtime.sendMessage({action:'next'});
      }
    });
  });

  function fillForm(d,f){
    if(document.getElementById(F_USERNAME))document.getElementById(F_USERNAME).value=d.username||'';
    if(document.getElementById(F_EMAIL))document.getElementById(F_EMAIL).value=d.email||'';
    if(document.getElementById(F_PHONE))document.getElementById(F_PHONE).value=d.phone||'';
    if(document.getElementById(F_FRIEND))document.getElementById(F_FRIEND).value=f||'';
    const btn=document.querySelector(SUBMIT);
    if(btn){
      btn.scrollIntoView({behavior:'smooth',block:'center'}); // auto scroll
      setTimeout(()=>btn.click(),600);
    }
  }
})();
