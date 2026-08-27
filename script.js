const menuBtn=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav');
menuBtn?.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const filterButtons=document.querySelectorAll('.filters button');
const galleryItems=document.querySelectorAll('.gallery figure');
filterButtons.forEach(btn=>{
  btn.addEventListener('click',()=>{
    filterButtons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const filter=btn.dataset.filter;
    galleryItems.forEach(item=>{
      item.style.display=(filter==='all'||item.dataset.cat===filter)?'block':'none';
    });
  });
});

document.getElementById('bookingForm')?.addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const data=new FormData(form);
  const text=`Booking Request%0AName: ${encodeURIComponent(data.get('name'))}%0APhone: ${encodeURIComponent(data.get('phone'))}%0ADate: ${encodeURIComponent(data.get('date'))}%0AEvent: ${encodeURIComponent(data.get('event'))}%0ALocation: ${encodeURIComponent(data.get('location'))}%0A${encodeURIComponent(data.get('message'))}`;
  const phone='8801745165051';
  document.getElementById('formMsg').textContent='Opening WhatsApp with your booking details...';
  window.open(`https://wa.me/${phone}?text=${text}`,'_blank');
});
