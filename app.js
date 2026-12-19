'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateChecklist(list, skills) {
  const items = skills.map(skill => {
    const item = document.createElement('li');
    const check = document.createElement('span');
    check.className = 'check';
    check.setAttribute('aria-hidden', 'true');
    item.append(check, document.createTextNode(skill));
    return item;
  });
  list.replaceChildren(...items);
}

const roadmap = [
 {title:'Unreal Fundamentals',desc:'Hiểu cách Unreal Engine tổ chức một project, làm việc với Level, Actor và Components. Bắt đầu bằng các tương tác đơn giản.',skills:['Editor, Level, Actor & Components','Input, Camera và Character cơ bản','Vật liệu, ánh sáng và môi trường'],output:'Một scene 3D tương tác được.',image:'project-1.webp',tag:'Concept thực hành nền tảng'},
 {title:'Blueprint & Gameplay',desc:'Chuyển ý tưởng thành logic vận hành bằng Blueprint. Xây dựng cơ chế chơi, phản hồi và điều kiện hoàn thành.',skills:['Variables, Events và Functions','Collision, tương tác, điều kiện thắng/thua','UI, điểm số và trạng thái game'],output:'Prototype có vòng lặp gameplay cơ bản.',image:'project-1.webp',tag:'Concept gameplay platform'},
 {title:'C++ & Game Systems',desc:'Tiếp cận lập trình C++ và cách tổ chức các hệ thống gameplay. Kết hợp công cụ trực quan và code ở phạm vi phù hợp.',skills:['C++ cơ bản trong ngữ cảnh Unreal','Kiến trúc gameplay và tái sử dụng logic','Debug, dữ liệu và hệ thống tương tác'],output:'Prototype có các hệ thống được tổ chức rõ ràng.',image:'project-3.webp',tag:'Concept hệ thống game'},
 {title:'Final Game Project',desc:'Tổng hợp các kiến thức đã học vào dự án có phạm vi kiểm soát. Hoàn thiện trải nghiệm người chơi và chuẩn bị bản trình diễn.',skills:['Lập kế hoạch, thiết kế và tích hợp tính năng','Kiểm thử, xử lý lỗi và tối ưu cơ bản','Đóng gói bản chơi thử và trình bày dự án'],output:'Bản prototype có thể trình diễn.',image:'project-2.webp',tag:'Concept dự án cuối khóa'}
];
const tabs=$$('.road-tab');
function setStep(i,focus=false){
 const data=roadmap[i];
 if(!data) return;
 tabs.forEach((b,index)=>{const active=i===index;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});
 const panel=$('#road-panel'); panel.setAttribute('aria-labelledby','step'+i);
 const copy=$('#roadCopy'); copy.replaceChildren();
 const eyebrow=document.createElement('p');eyebrow.className='eyebrow';eyebrow.textContent='CHẶNG '+String(i+1).padStart(2,'0');
 const title=document.createElement('h3');title.textContent=data.title;
 const desc=document.createElement('p');desc.textContent=data.desc;
 const list=document.createElement('ul');list.className='checklist';
 updateChecklist(list, data.skills);
 const h=document.createElement('h4');h.textContent='SẢN PHẨM DỰ KIẾN';
 const out=document.createElement('p');out.textContent=data.output;out.style.marginBottom='0';
 copy.append(eyebrow,title,desc,list,h,out);
 const image = $('#roadImage');
 const imagePath = 'assets/' + data.image;
 const imageChanged = image.getAttribute('src') !== imagePath;
 if (imageChanged) image.src = imagePath;
 image.alt = data.tag;
 $('#roadImageTag').textContent = data.tag;
 if (panel.dataset.step !== undefined && panel.dataset.step !== String(i) && !reducedMotion.matches && copy.animate) {
   copy.getAnimations().forEach(animation => animation.cancel());
   copy.animate([{ opacity: .65, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], {
     duration: 320, easing: 'ease-out',
   });
   if (imageChanged) {
     image.getAnimations().forEach(animation => animation.cancel());
     image.animate([{ opacity: .5, scale: '1.055' }, { opacity: 1, scale: '1' }], {
       duration: 440, easing: 'ease-out',
     });
   }
 }
 panel.dataset.step = i;
 if(focus) tabs[i].focus();
}
tabs.forEach((b,i)=>{b.addEventListener('click',()=>setStep(i));b.addEventListener('keydown',e=>{let next; if(['ArrowDown','ArrowRight'].includes(e.key))next=(i+1)%tabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();setStep(next,true);});});
setStep(0);
const menu=$('#menuToggle'), nav=$('#navLinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Mở menu');}
menu.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Đóng menu':'Mở menu');});
$$('a',nav).forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
const links=$$('a',nav);
const sections=links.map(a=>$(a.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver' in window){
 const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>{const isCurrent=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('current',isCurrent);if(isCurrent)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}),{rootMargin:'-20% 0px -55% 0px'});
 sections.forEach(s=>ob.observe(s));

 const reveal = new IntersectionObserver(entries => {
   entries.forEach(entry => {
     if (!entry.isIntersecting) return;
     entry.target.classList.add('motion-enter');
     reveal.unobserve(entry.target);
   });
 }, { threshold: .12 });
 $$('.section-head, .course-feature, .skill-grid, .roadmap, .project-card, .process article, .info-grid, .faq-intro, .consult-copy')
   .forEach(element => reveal.observe(element));
}

const projectMotion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
$$('.project-card').forEach(card => {
 const reset = () => {
   for (const property of ['--light-x', '--light-y', '--tilt-x', '--tilt-y']) card.style.removeProperty(property);
 };
 card.addEventListener('pointermove', event => {
   if (!projectMotion.matches || event.pointerType === 'touch') return;
   const bounds = card.getBoundingClientRect();
   const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
   const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
   card.style.setProperty('--light-x', `${x * 100}%`);
   card.style.setProperty('--light-y', `${y * 100}%`);
   card.style.setProperty('--tilt-x', `${(0.5 - y) * 9}deg`);
   card.style.setProperty('--tilt-y', `${(x - 0.5) * 10}deg`);
 });
 card.addEventListener('pointerleave', reset);
 projectMotion.addEventListener('change', reset);
});
const projects=[
 {title:'Neon Training',img:'project-1.webp',description:'Một concept phòng huấn luyện sci-fi với các nền tảng, chướng ngại và mục tiêu. Đây là đề xuất prototype, không phải trò chơi đã hoàn thiện.',skills:['Input và điều khiển nhân vật','Collision và platform tương tác','Điều kiện hoàn thành và UI phản hồi']},
 {title:'Lost Valley',img:'project-2.webp',description:'Một concept màn chơi khám phá thung lũng với lối đi, môi trường và ánh sáng dẫn hướng. Phạm vi prototype được đề xuất cho việc luyện tập level design.',skills:['Bố trí địa hình, cảnh quan và lối đi','Ánh sáng và vật liệu môi trường','Tương tác và mục tiêu khám phá']},
 {title:'Night Circuit',img:'project-3.webp',description:'Một concept thành phố tương lai về đêm, hướng tới trải nghiệm góc nhìn thứ ba với nhiệm vụ và các điểm tương tác.',skills:['Character và Camera','Game State, mục tiêu và giao diện','Tổ chức, kiểm thử và hoàn thiện prototype']}
];
const dialog=$('#projectDialog');
let previousFocus;
$$('[data-project]').forEach(btn=>btn.addEventListener('click',()=>{
 const d=projects[Number(btn.dataset.project)];if(!d)return;
 previousFocus=btn;$('#dialogTitle').textContent=d.title;$('#dialogDescription').textContent=d.description;
 $('#dialogImage').src='assets/'+d.img;$('#dialogImage').alt='Concept '+d.title;
 updateChecklist($('#dialogSkills'), d.skills);
 dialog.showModal();document.body.style.overflow='hidden';$('#dialogClose').focus();
}));
$('#dialogClose').addEventListener('click',()=>dialog.close());
$('#dialogCta').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';if(previousFocus)previousFocus.focus({preventScroll:true});});
const form=$('#consultForm'),fields=$('#formFields'),success=$('#formSuccess');
let draft=null;
function markInvalid(input,error,text){input.setAttribute('aria-invalid',text?'true':'false');if(text)input.setAttribute('aria-describedby',error.id);else input.removeAttribute('aria-describedby');error.textContent=text;}
function validContact(value){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)||/^\+?[0-9][0-9\s().-]{7,18}$/.test(value);}
[
 ['name','nameError'],
 ['contact','contactError'],
 ['consent','consentError']
].forEach(([id,err])=>$('#'+id).addEventListener('input',()=>markInvalid($('#'+id),$('#'+err),'')));
form.addEventListener('submit',e=>{
 e.preventDefault();
 const name=$('#name'),contact=$('#contact'),consent=$('#consent');
 const problems=[];
 const nameError=name.value.trim().length<2?'Vui lòng nhập họ và tên.':'';
 const contactError=!validContact(contact.value.trim())?'Nhập email hoặc số điện thoại hợp lệ.':'';
 const consentError=!consent.checked?'Bạn cần xác nhận đây là bản minh họa.':'';
 [[name,$('#nameError'),nameError],[contact,$('#contactError'),contactError],[consent,$('#consentError'),consentError]].forEach(([input,error,text])=>{markInvalid(input,error,text);if(text)problems.push(input);});
 if(problems.length){problems[0].focus();return;}
 draft={name:name.value.trim(),contact:contact.value.trim(),level:$('#level').value||'Chưa chọn',goal:$('#goal').value.trim()||'Chưa nhập'};
 fields.hidden=true;success.hidden=false;$('#downloadDraft').focus();
});
$('#downloadDraft').addEventListener('click',()=>{
 if(!draft)return;
 const text='M-SCI ACADEMY — BẢN NHÁP TƯ VẤN (CHƯA GỬI)\n\nHọ tên: '+draft.name+'\nLiên hệ: '+draft.contact+'\nTrình độ: '+draft.level+'\nMục tiêu: '+draft.goal+'\n\nĐây là bản nháp trên thiết bị của bạn.';
 const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download='M-SCI-yeu-cau-tu-van-nhap.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
});
$('#formReset').addEventListener('click',()=>{draft=null;form.reset();success.hidden=true;fields.hidden=false;$('#name').focus();});
