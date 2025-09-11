const formURL="https://help.snapchat.com/hc/en-us/requests/new?co=true&ticket_form_id=149423";

chrome.runtime.onMessage.addListener((msg,sender)=>{
  if(msg.action==='startAutomation'){
    chrome.storage.sync.set({running:true},processNext);
  }
  if(msg.action==='next'){
    if(sender.tab?.id)chrome.tabs.remove(sender.tab.id);
    processNext();
  }
});

function processNext(){
  chrome.storage.sync.get(['friends','running'],d=>{
    if(!d.running)return;
    if(!Array.isArray(d.friends)||!d.friends.length){
      chrome.storage.sync.set({running:false});
      return;
    }
    chrome.tabs.create({url:formURL,active:true});
  });
}
