const sl=ms=>new Promise(r=>setTimeout(r,ms));
const setv=(el,v)=>{const p=el.tagName=='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(p,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));el.dispatchEvent(new Event('blur',{bubbles:true}));};
window.run=async(d)=>{
 for(let i=0;i<40&&!document.getElementById('listing-title-input');i++)await sl(300);
 const ex=document.querySelector('[aria-label="Expand to edit category section"]'); if(ex){ex.click();await sl(800);}
 const tb=[...document.querySelectorAll('button')].find(b=>b.getAttribute('aria-label')==='What type of item is it?'||b.textContent.trim()==='Physical'); if(!tb) return 'ERR type';
 tb.click(); await sl(500);
 const opt=[...document.querySelectorAll('[role=option],li,button,div')].find(e=>e.textContent.trim()==='Digital'&&e.offsetParent&&e.children.length<3); if(!opt) return 'ERR digital';
 opt.click(); await sl(700);
 const yes=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Yes, apply'); if(!yes) return 'ERR confirm'; yes.click(); await sl(1000);
 const mto=[...document.querySelectorAll('input[type=checkbox]')].find(c=>{const l=document.querySelector(`label[for="${c.id}"]`);return l&&/made to order/.test(l.textContent)});
 if(mto&&mto.checked){document.querySelector(`label[for="${mto.id}"]`).click();await sl(600);}
 setv(document.getElementById('listing-title-input'),d.title);
 setv(document.getElementById('listing-description-textarea'),d.desc);
 const pr=document.getElementById('listing-price-input'); if(!pr) return 'ERR price'; pr.focus(); setv(pr,'0.99'); pr.blur();
 setv(document.getElementById('listing-quantity-input'),'999');
 const cur=()=>[...document.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||'').filter(l=>l.startsWith('Delete tag ')).map(l=>l.slice(11));
 for(const t of cur()){ if(!d.tags.includes(t)){[...document.querySelectorAll('button')].find(b=>b.getAttribute('aria-label')==='Delete tag '+t).click();await sl(250);} }
 const inp=document.getElementById('listing-tags-input');
 for(const t of d.tags){ if(cur().includes(t)||cur().length>=13) continue; setv(inp,t);await sl(150);[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Add').click();await sl(300);}
 const fi=[...document.querySelectorAll('input[type=file]')].find(i=>!/video/.test(i.accept||'')); if(!fi) return 'ERR fileinput';
 const b=await fetch(d.url).then(r=>{if(!r.ok)throw new Error('dl '+r.status);return r.blob()});
 const dt=new DataTransfer(); dt.items.add(new File([b],d.fname,{type:'image/jpeg'})); fi.files=dt.files; fi.dispatchEvent(new Event('change',{bubbles:true}));
 let up=false; for(let i=0;i<60;i++){await sl(500); if(document.body.innerText.includes(d.fname)){up=true;break;}} if(!up) return 'ERR upload';
 await sl(1500);
 const earn=(document.body.innerText.match(/Estimated earnings: [^\n]*/)||[''])[0];
 if(!earn.includes('0.45')) return 'ERR price not set '+earn;
 [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Save as draft').click();
 for(let i=0;i<40;i++){await sl(500); if(!location.href.includes('listing-editor')) return 'OK';}
 return 'ERR save '+JSON.stringify([...document.querySelectorAll('[role=alert]')].map(e=>e.innerText.trim()).filter(Boolean).slice(0,3));
};
