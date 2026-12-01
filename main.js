const PAGES=[['index.html','หน้าแรก'],['about.html','ประวัติส่วนตัว'],['projects.html','ผลงาน'],['activities.html','กิจกรรม/เกียรติบัตร'],['contact.html','ติดต่อ']];
const cur=location.pathname.split('/').pop()||'index.html';
const links=c=>PAGES.map(([h,t])=>`<a href="${h}" class="${c} ${h===cur?'text-pink-600 font-semibold border-b-2 border-pink-400':'text-gray-600 hover:text-pink-500'}">${t}</a>`).join('');
document.getElementById('navbar').innerHTML=`<header class="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-pink-100"><div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between"><a href="index.html" class="font-bold text-pink-500 text-lg">อธิษฐาน Portfolio</a><nav class="hidden md:flex gap-6 text-sm">${links('py-1')}</nav><button id="mb" class="md:hidden text-2xl text-pink-500" aria-label="เมนู">☰</button></div><nav id="mm" class="hidden flex-col px-4 pb-3 gap-2 md:hidden">${links('py-1')}</nav></header>`;
document.getElementById('mb').onclick=()=>{const m=document.getElementById('mm');m.classList.toggle('hidden');m.classList.toggle('flex')};
document.getElementById('footer').innerHTML=`<footer class="bg-pink-100 mt-16"><div class="max-w-6xl mx-auto px-4 py-8 text-center text-sm text-pink-900"><p class="font-semibold">นางสาว อธิษฐาน รัตนาสาธิต</p><p>โรงเรียนเตรียมอุดมศึกษาพัฒนาการ รัชดา</p><p class="mt-2 text-pink-700">© 2026 Student Portfolio · TCAS รอบ Portfolio</p></div></footer>`;
// รูปโหลดไม่ได้ -> แสดงพื้นหลังสีชมพูแทนรูปแตก
addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&!i.dataset.f){i.dataset.f=1;i.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#fbcfe8"/></svg>')}},true);
// Lightbox: คลิกรูปที่มี data-lightbox
const lb=document.createElement('div');lb.className='hidden fixed inset-0 z-50 bg-black/80 items-center justify-center p-4 cursor-zoom-out';lb.innerHTML='<img class="max-h-[90vh] max-w-full rounded-lg" alt="">';document.body.appendChild(lb);
lb.onclick=()=>{lb.classList.add('hidden');lb.classList.remove('flex')};
document.addEventListener('click',e=>{const i=e.target.closest('img[data-lightbox]');if(i){lb.firstChild.src=i.src;lb.firstChild.alt=i.alt;lb.classList.remove('hidden');lb.classList.add('flex')}});
