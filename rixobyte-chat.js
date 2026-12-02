/* Rixobyte AI chat. Credentials are held by the server, never in this file. */
(() => {
  'use strict';
  if (document.getElementById('rb-chat')) return;
  const icon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-4.5L7 19v-4a3 3 0 0 1-2-2.8z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 5.8l.95 2.25 2.25.95-2.25.95L12 12.2l-.95-2.25L8.8 9l2.25-.95z" fill="currentColor"/></svg>';
  const copy = {
    nl: {open:'Chat openen',close:'Chat sluiten',name:'Rixo',sub:'Online · AI-assistent van Rixobyte',hint:'Vragen? Ik help je graag!',welcome:'Hoi, ik ben Rixo! Ik beantwoord je vragen over websites, prijzen en planning. Kies een onderwerp of typ gewoon je vraag.',note:'Automatische antwoorden uit de website · nog geen live AI of medewerker.',placeholder:'Stel je vraag…',send:'Versturen',label:'Jouw bericht',contact:'Contact met Raman',topics:['Wat kost een website?','Wat kan Rixobyte voor mij doen?','Hoe lang duurt het?','Ik wil een offerte'],fallback:'Hier heb ik geen vast antwoord op. Neem contact op met Raman; hij helpt je verder.',greeting:'Hoi! Ik help met vragen over websites, prijzen, planning en onderhoud. Waar wil je meer over weten?',thanks:'Graag gedaan! Heb je nog een vraag over je website?',answers:[
      ['prijs|kost|tarief|budget|offerte|euro','De prijs hangt af van het aantal pagina’s, de functies en de beschikbare inhoud. Na een kennismaking ontvang je een offerte met een duidelijke omschrijving en prijs. Vertel Raman wat je wilt laten maken.'],
      ['hoe lang|duur|planning|wanneer|snel|oplever','De planning hangt af van de grootte van je project en de beschikbaarheid van teksten, foto’s en feedback. Raman spreekt de planning met je af voordat het werk begint.'],
      ['bestaand|aanpas|redesign|vernieuw','Ja, Rixobyte kan je bestaande website bekijken en verbeteren. Samen bespreek je of aanpassen of opnieuw opbouwen het beste bij je wensen past.'],
      ['onderhoud|hosting|domein|support','Onderhoud en verdere aanpassingen zijn mogelijk. Werkzaamheden en kosten worden vooraf afgesproken. Hosting en je domein bespreek je bij de start van het project.'],
      ['dienst|doen|bouw|maken|website|webdesign|software','Rixobyte ontwerpt en bouwt websites voor ondernemers en helpt met redesign, softwareontwikkeling en websiteonderhoud. Je hebt direct contact met Raman, de maker.'],
      ['contact|mail|telefoon|whatsapp|spreken','Je kunt Raman bereiken via info@rixobyte.com of 06 10456676. Via de contactpagina kun je ook WhatsApp openen of je project bespreken.'],
      ['project|portfolio|voorbeeld|werk','Bekijk het projectenoverzicht op de homepage voor werk zoals Aripa, Rijschool Arend, Akaareno en Glansora.'],
      ['wie|raman|over jou|bedrijf','Rixobyte is het merk van Raman Resitoglu voor webdesign, softwareontwikkeling en digitale ondersteuning, onder RamanVision. Je hebt direct contact met de maker.'],
      ['ai|mens|robot|chatgpt','Ik geef vaste antwoorden op veelgestelde vragen over Rixobyte. Er is nog geen AI-dienst gekoppeld. Voor persoonlijk advies kun je Raman bereiken.']
    ]},
    en: {open:'Open chat',close:'Close chat',name:'Rixo',sub:'Online · Rixobyte AI assistant',hint:'Questions? Happy to help!',welcome:'Hi, I am Rixo! I can answer questions about websites, pricing and timing. Pick a topic or just type your question.',note:'Automatic answers from this website · no live AI or human agent yet.',placeholder:'Ask your question…',send:'Send',label:'Your message',contact:'Contact Raman',topics:['How much does a website cost?','What does Rixobyte do?','How long does it take?','I would like a quote'],fallback:'I do not have a prepared answer to that. Contact Raman and he can help you personally.',greeting:'Hi! I can help with questions about websites, pricing, timing and maintenance. What would you like to know?',thanks:'You are welcome! Any other questions about your website?',answers:[
      ['cost|price|pricing|budget|quote|euro','Pricing depends on the number of pages, features and available content. After an introduction, Raman provides a quote describing the work and price. Tell him about your plans.'],
      ['how long|timing|timeline|when|delivery|quick','Timing depends on the size of your project and the availability of text, images and feedback. The schedule is agreed before work begins.'],
      ['existing|redesign|change|update|rebuild','Yes, Rixobyte can review and improve your existing website. You can discuss whether updating or rebuilding it best suits your needs.'],
      ['maintenance|hosting|domain|support','Ongoing maintenance and changes are possible. The work and costs are agreed in advance. Hosting and your domain are discussed when starting the project.'],
      ['service|do|build|make|website|design|software','Rixobyte designs and builds websites for businesses, and helps with redesigns, software development and website maintenance. You work directly with Raman, the maker.'],
      ['contact|email|phone|whatsapp|speak','Contact Raman at info@rixobyte.com or +31 6 10456676. The contact page also has a WhatsApp link and options to discuss your project.'],
      ['project|portfolio|example|work','See the projects on the homepage for work including Aripa, Rijschool Arend, Akaareno and Glansora.'],
      ['who|raman|about|company','Rixobyte is Raman Resitoglu’s brand for web design, software development and digital support, under RamanVision. You work directly with the maker.'],
      ['ai|human|robot|chatgpt','I provide prepared answers to frequently asked questions about Rixobyte. No AI service is connected yet. For personal advice, contact Raman.']
    ]}
  };
  const root = document.createElement('div'); root.id = 'rb-chat';
  root.innerHTML = '<section class="rb-panel" id="rb-panel" role="dialog" aria-labelledby="rb-title" hidden><header class="rb-head"><span class="rb-avatar"><b>R</b><i class="rb-dot"></i></span><div><h2 id="rb-title"></h2><p class="rb-sub"></p></div><button class="rb-close" type="button"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button></header><div class="rb-messages" role="log" aria-live="polite" aria-relevant="additions"></div><div class="rb-topics"></div><a class="rb-contact" href="contact.html"></a><form class="rb-form"><label class="rb-sr" for="rb-input"></label><input id="rb-input" type="text" autocomplete="off" maxlength="500"><button class="rb-send" type="submit"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 7-7 7 7M12 5v15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></form><p class="rb-note"></p></section><p class="rb-hint" hidden aria-hidden="true"></p><button class="rb-launch" type="button" aria-controls="rb-panel" aria-expanded="false">'+icon+'</button>';
  document.body.append(root);
  const $ = s => root.querySelector(s);
  const launch = $('.rb-launch'), panel = $('.rb-panel'), input = $('#rb-input'), messages = $('.rb-messages');
  let lang, texts, pending=false, controller;
  let history=[];
  function message(text, user=false) {
    const el = document.createElement('p'); el.className='rb-message'+(user?' rb-user':''); el.textContent=text; messages.append(el);
    while(messages.children.length > 40) messages.firstElementChild.remove();
    messages.scrollTop=messages.scrollHeight;
  }
  const hint=$('.rb-hint');
  function hideHint(){hint.hidden=true;try{sessionStorage.setItem('rb-hint','1');}catch(e){}}
  function setOpen(open) {
    if(open)hideHint();
    panel.hidden=!open; launch.setAttribute('aria-expanded',String(open)); launch.setAttribute('aria-label',open?texts.close:texts.open);
    if(open) input.focus({preventScroll:true}); else launch.focus({preventScroll:true});
  }
  function translate() {
    const next=document.documentElement.lang.startsWith('en')?'en':'nl'; if(lang===next)return;
    if(controller)controller.abort(); history=[];
    lang=next; texts=copy[lang];
    texts.note = lang==='nl' ? 'AI via OverControl · antwoorden kunnen fouten bevatten. Deel geen gevoelige gegevens.' : 'AI via OverControl · answers may be incorrect. Do not share sensitive information.';
    $('#rb-title').textContent=texts.name; $('.rb-sub').textContent=texts.sub; $('.rb-note').textContent=texts.note;
    $('.rb-close').setAttribute('aria-label',texts.close); launch.setAttribute('aria-label',panel.hidden?texts.open:texts.close);
    $('.rb-send').setAttribute('aria-label',texts.send); $('.rb-sr').textContent=texts.label; input.placeholder=texts.placeholder;
    $('.rb-contact').textContent=texts.contact+' ↗'; hint.textContent=texts.hint;
    $('.rb-topics').replaceChildren(); messages.replaceChildren(); message(texts.welcome);
    texts.topics.forEach(topic=>{const b=document.createElement('button');b.type='button';b.textContent=topic;b.addEventListener('click',()=>submit(topic));$('.rb-topics').append(b);});
  }
  async function submit(value) {
    const text=value.trim().slice(0,500);if(!text||pending)return;
    const activeLang=lang;
    message(text,true); input.value='';pending=true;
    controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),30000);
    const send=$('.rb-send');send.disabled=true;
    root.setAttribute('aria-busy','true');
    message('');
    const status=messages.lastElementChild;
    status.classList.add('rb-typing');status.setAttribute('aria-label',lang==='nl'?'Rixo typt…':'Rixo is typing…');
    status.innerHTML='<span class="rb-spin"><b>R</b></span><span class="rb-typing-text"></span><i></i><i></i><i></i>';status.querySelector('.rb-typing-text').textContent=lang==='nl'?'Rixo typt':'Rixo is typing';
    const requestMessages=[...history,{role:'user',content:text}].slice(-9);
    try {
      const response=await fetch('https://rixobyte-chat-api.mrr-zakelijk.chatgpt.site/chat',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({messages:requestMessages}),signal:controller.signal,credentials:'omit'
      });
      if(!response.ok)throw new Error(String(response.status));
      const data=await response.json();
      if(typeof data.reply!=='string'||!data.reply.trim())throw new Error('Empty answer');
      if(lang!==activeLang)return;
      status.classList.remove('rb-typing');status.removeAttribute('aria-label');status.textContent=data.reply;
      history=[...requestMessages,{role:'assistant',content:data.reply.slice(0,1500)}].slice(-8);
    } catch(error) {
      if(lang!==activeLang)return;
      status.classList.remove('rb-typing');status.removeAttribute('aria-label');
      status.textContent=lang==='nl'
        ? (error.message==='429'?'Je hebt veel berichten gestuurd. Probeer het over een minuut opnieuw.':'De AI is nu niet bereikbaar. Probeer opnieuw of neem contact op met Raman.')
        : (error.message==='429'?'Too many messages. Try again in a minute.':'The AI is unavailable right now. Try again or contact Raman.');
      input.value=text;
    } finally {
      clearTimeout(timeout);pending=false;send.disabled=false;root.removeAttribute('aria-busy');
      messages.scrollTop=messages.scrollHeight;
    }
  }
  launch.addEventListener('click',()=>setOpen(panel.hidden)); $('.rb-close').addEventListener('click',()=>setOpen(false));
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();setOpen(false);}});
  $('.rb-form').addEventListener('submit',e=>{e.preventDefault();submit(input.value);});
  let seen=false;try{seen=sessionStorage.getItem('rb-hint')==='1';}catch(e){}
  if(!seen)setTimeout(()=>{if(panel.hidden){hint.hidden=false;setTimeout(hideHint,9000);}},3500);
  translate(); new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
