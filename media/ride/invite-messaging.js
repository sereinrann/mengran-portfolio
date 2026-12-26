(() => {
  const $=id=>document.getElementById(id);
  const apps={
    Instagram:{skin:'instagram',eyebrow:'DIRECT MESSAGES',title:'Send to',heading:'Suggested',delivery:'Sent'},
    TikTok:{skin:'tiktok',eyebrow:'MESSAGES',title:'Send to a friend',heading:'Friends',delivery:'Sent'},
    WhatsApp:{skin:'whatsapp',eyebrow:'NEW MESSAGE',title:'Send to…',heading:'Contacts',delivery:'Delivered ✓✓'},
    Telegram:{skin:'telegram',eyebrow:'NEW MESSAGE',title:'Choose a chat',heading:'Contacts',delivery:'Delivered ✓✓'}
  };
  let options,recipient=null,contacts=[],view='contacts',sent=false;
  const initials=name=>name.trim().split(/\s+/).map(part=>part[0]).slice(0,2).join('').toUpperCase();
  function detail(name){
    if(options.channel==='Instagram'||options.channel==='TikTok')return '@'+name.toLowerCase().replace(/[^a-z0-9]+/g,'.').replace(/^\.|\.$/g,'')+'.sg';
    return options.channel==='Telegram'?'last seen recently':'Mobile';
  }
  function renderContacts(){
    const query=$('msgSearch').value.trim().toLowerCase();
    const rows=contacts.filter(person=>person.name.toLowerCase().includes(query)).map(person=>{
      const button=document.createElement('button');button.type='button';button.className='msg-contact';
      button.setAttribute('aria-pressed',String(recipient?.name===person.name));
      const avatar=document.createElement('span');avatar.className='msg-avatar';avatar.style.background=person.color;avatar.textContent=initials(person.name);
      const copy=document.createElement('span');copy.className='msg-contact-copy';
      const name=document.createElement('strong');name.textContent=person.name;
      const sub=document.createElement('small');sub.textContent=detail(person.name);copy.append(name,sub);
      const check=document.createElement('span');check.className='msg-select';check.textContent='✓';check.setAttribute('aria-hidden','true');
      button.append(avatar,copy,check);
      button.addEventListener('click',()=>{recipient=person;renderContacts();});return button;
    });
    if(!rows.length){const empty=document.createElement('p');empty.className='msg-empty';empty.textContent='No contacts found';rows.push(empty);}
    $('msgContacts').replaceChildren(...rows);
    $('msgSelection').textContent=recipient?'Selected: '+recipient.name:'Select one person';
    $('msgContinue').disabled=!recipient;
  }
  function showContacts(){
    view='contacts';sent=false;
    $('msgContactView').hidden=false;$('msgChatView').hidden=true;renderContacts();
  }
  function showChat(){
    if(!recipient)return;
    view='chat';sent=false;
    $('msgContactView').hidden=true;$('msgChatView').hidden=false;
    $('msgPeerAvatar').textContent=initials(recipient.name);$('msgPeerAvatar').style.background=recipient.color;
    $('msgPeerName').textContent=recipient.name;$('msgPeerDetail').textContent=detail(recipient.name);
    const record={...options.record,name:recipient.name};
    $('msgDraftText').textContent=options.messageFor(record)+' Your First Waymo ride is waiting!';
    $('msgBubble').hidden=true;$('msgDelivery').hidden=true;$('msgChatHint').hidden=false;
    $('msgComposer').hidden=false;$('msgSentFooter').hidden=true;
  }
  function send(){
    if(!recipient||sent)return;
    sent=true;
    const record={...options.record,name:recipient.name};
    $('msgSentText').textContent=options.messageFor(record)+' Your First Waymo ride is waiting!';
    $('msgRideLink').href=options.urlFor(record);
    $('msgBubble').hidden=false;$('msgDelivery').hidden=false;$('msgChatHint').hidden=true;
    $('msgDelivery').textContent=apps[options.channel].delivery+' · Just now';
    $('msgSentSummary').textContent='Invitation sent to '+recipient.name;
    $('msgComposer').hidden=true;$('msgSentFooter').hidden=false;
    options.onSent(record,options.channel);
  }
  function close(){ $('inviteMessenger').hidden=true; }
  window.WaymoInviteMessaging={open(value){
    if(!apps[value.channel])return;
    options=value;recipient=null;sent=false;
    const app=apps[value.channel];
    contacts=[...new Set([value.record.name,'Maya Tan','Jun Wei','Sofia Lim'])].map((name,index)=>({name,color:['#977ca2','#d79772','#699f94','#8599bc'][index%4]}));
    $('inviteMessenger').dataset.app=app.skin;
    $('inviteMessenger').setAttribute('aria-label',value.channel+' invitation message preview');
    $('msgAppName').textContent=value.channel;$('msgEyebrow').textContent=app.eyebrow;
    $('msgPickerTitle').textContent=app.title;$('msgContactHeading').textContent=app.heading;
    $('msgSearch').value='';showContacts();$('inviteMessenger').hidden=false;$('msgSearch').focus();
  },close};
  $('msgSearch').addEventListener('input',renderContacts);
  $('msgContinue').addEventListener('click',showChat);
  $('msgSend').addEventListener('click',send);
  $('msgDone').addEventListener('click',close);
  $('msgClose').addEventListener('click',close);
  $('msgBack').addEventListener('click',()=>{if(view==='chat')showContacts();else{close();options.onBack();}});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')close();});
})();
