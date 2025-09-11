// ===== Storage wrappers (works in extension + webpage) =====
const useChrome = typeof chrome !== "undefined" && chrome.storage;
const storageSync = useChrome ? chrome.storage.sync : {
  get:(k,cb)=>cb(JSON.parse(localStorage.getItem("syncData")||"{}")),
  set:(o,cb)=>{localStorage.setItem("syncData",JSON.stringify({...JSON.parse(localStorage.getItem("syncData")||"{}"),...o})); if(cb)cb();}
};
const storageLocal = useChrome ? chrome.storage.local : {
  get:(k,cb)=>cb(JSON.parse(localStorage.getItem("localData")||"{}")),
  set:(o,cb)=>{localStorage.setItem("localData",JSON.stringify({...JSON.parse(localStorage.getItem("localData")||"{}"),...o})); if(cb)cb();},
  remove:(k,cb)=>{localStorage.removeItem("localData"); if(cb)cb();}
};

// ===== Elements =====
const statusText=document.getElementById('statusText');
const progressText=document.getElementById('progressText');
const friendFileInput=document.getElementById('friendFile');
const clearFileBtn=document.getElementById('clearFileBtn');
const friendSearch=document.getElementById('friendSearch');
const friendsListEl=document.getElementById('friendsList');
const selectedChipsEl=document.getElementById('selectedChips');
const uploadBox=document.getElementById('uploadBox');
const uploadText=document.getElementById('uploadText');

let allFriends=[]; 
let selectedFriends=[];

// ===== Helpers =====
function updateStatus(t){statusText.textContent=t;}
function updateProgress(rem,total){progressText.textContent=total?`Friends Selected: ${rem}/${total}`:'';}
function persistSelection(){storageSync.set({friends:selectedFriends});updateProgress(selectedFriends.length,selectedFriends.length);}

function renderChips(){
  selectedChipsEl.innerHTML='';
  selectedFriends.forEach(u=>{
    const f=allFriends.find(x=>x.username===u)||{username:u,name:''};
    const chip=document.createElement('div');chip.className='chip';
    chip.innerHTML=`<span>${f.name||u}</span><span class="remove" data-username="${u}">&times;</span>`;
    selectedChipsEl.appendChild(chip);
    chip.querySelector('.remove').addEventListener('click',()=>{
      selectedFriends=selectedFriends.filter(x=>x!==u);persistSelection();renderChips();
      const cb=friendsListEl.querySelector(`input[value="${CSS.escape(u)}"]`);if(cb)cb.checked=false;
    });
  });
}

// ===== Friend list rendering =====
function renderFriendsInBatches(list){
  friendsListEl.innerHTML='';
  if(!list.length){friendsListEl.classList.add('hidden');return;}
  friendsListEl.classList.remove('hidden');

  // ✅ Add header with close button
  const header=document.createElement('div');
  header.className='friends-header';
  header.innerHTML=`<span>Select Friends</span><button id="closeDropdownBtn">✕</button>`;
  friendsListEl.appendChild(header);

  document.getElementById('closeDropdownBtn').addEventListener('click',()=>{
    friendsListEl.classList.add('hidden');
  });

  let i=0;const batch=50;
  function batchRender(){
    list.slice(i,i+batch).forEach(f=>{
      const item=document.createElement('div');item.className='friend-item';
      const cb=document.createElement('input');cb.type='checkbox';cb.value=f.username;cb.checked=selectedFriends.includes(f.username);

      cb.addEventListener('change',(e)=>{
        e.stopPropagation();
        if(cb.checked){
          if(!selectedFriends.includes(f.username))selectedFriends.push(f.username);
        }else{
          selectedFriends=selectedFriends.filter(x=>x!==f.username);
        }
        persistSelection();renderChips();
      });

      const label=document.createElement('label');
      label.textContent=`${f.name||f.username} (${f.username})`;
      item.appendChild(cb);
      item.appendChild(label);

      item.addEventListener('click',()=>{
        cb.checked=!cb.checked;
        cb.dispatchEvent(new Event('change'));
        friendSearch.value = ""; // clear search after selection
      });

      friendsListEl.appendChild(item);
    });
    i+=batch;if(i<list.length)requestAnimationFrame(batchRender);
  }
  batchRender();
}

function filterFriends(q){q=q.toLowerCase();if(!q)return allFriends;return allFriends.filter(f=>f.username.toLowerCase().includes(q)||(f.name||'').toLowerCase().includes(q));}

// ===== File handling =====
function handleFileUpload(file){
  const r=new FileReader();
  r.onload=e=>{
    try{
      const d=JSON.parse(e.target.result);
      allFriends=(Array.isArray(d)?d:[]).filter(f=>f.username).map(f=>({name:f.name||'',username:f.username}));
      storageLocal.set({friendsData:allFriends});
      renderFriendsInBatches(allFriends);
      uploadText.textContent=file.name;
    }catch(err){alert('Invalid JSON');}
  };
  r.readAsText(file);
}
function clearStoredFriendsData(){
  storageLocal.remove('friendsData',()=>{
    allFriends=[];friendsListEl.innerHTML='';friendFileInput.value='';
    uploadText.textContent="Choose or drop JSON";
  });
}

// ===== Init =====
document.addEventListener('DOMContentLoaded',()=>{
  // Load defaults + saved state
  storageSync.get(['username','email','phone','friends','running'],d=>{
    if(d.username)username.value=d.username; else username.value="kartik26.in";
    if(d.email)email.value=d.email; else email.value="guptakartik851@gmail.com";
    if(d.phone)phone.value=d.phone; else phone.value="9179774453";
    if(Array.isArray(d.friends))selectedFriends=d.friends;renderChips();
    updateStatus(d.running?'Running':'Idle');updateProgress(selectedFriends.length,selectedFriends.length);
  });
  storageLocal.get(['friendsData'],res=>{if(Array.isArray(res.friendsData))allFriends=res.friendsData;});

  // File input
  friendFileInput.addEventListener('change',e=>{if(e.target.files[0])handleFileUpload(e.target.files[0]);});
  clearFileBtn.addEventListener('click',()=>clearStoredFriendsData());

  // Drag & Drop
  ;['dragenter','dragover'].forEach(ev=>uploadBox.addEventListener(ev,e=>{e.preventDefault();uploadBox.classList.add('dragover');}));
  ;['dragleave','drop'].forEach(ev=>uploadBox.addEventListener(ev,e=>{e.preventDefault();uploadBox.classList.remove('dragover');}));
  uploadBox.addEventListener('drop',e=>{if(e.dataTransfer.files[0])handleFileUpload(e.dataTransfer.files[0]);});

  // Search
  friendSearch.addEventListener('focus',()=>renderFriendsInBatches(filterFriends(friendSearch.value)));
  friendSearch.addEventListener('input',()=>renderFriendsInBatches(filterFriends(friendSearch.value)));
  document.addEventListener('click',e=>{if(!friendsListEl.contains(e.target)&&e.target!==friendSearch)friendsListEl.classList.add('hidden');});

  // Form submit
  detailsForm.addEventListener('submit',e=>{
    e.preventDefault();
    const details={username:username.value.trim(),email:email.value.trim(),phone:phone.value.trim(),friends:selectedFriends,running:true};
    storageSync.set(details,()=>{
      updateStatus('Started');
      updateProgress(selectedFriends.length,selectedFriends.length);
      if(useChrome)chrome.runtime.sendMessage({action:'startAutomation'});
    });
  });
  stopBtn.addEventListener('click',()=>{storageSync.set({running:false},()=>{updateStatus('Stopped');updateProgress(0,0);});});
});
