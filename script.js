const menu=document.getElementById('nav'),toggle=document.getElementById('menuToggle');
toggle.addEventListener('click',()=>{menu.classList.toggle('open');toggle.setAttribute('aria-expanded',menu.classList.contains('open'));toggle.textContent=menu.classList.contains('open')?'×':'☰'});
document.getElementById('dropBtn').addEventListener('click',()=>document.querySelector('.dropdown').classList.toggle('open'));
document.querySelectorAll('.nav>a,.dropmenu a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');document.querySelector('.dropdown').classList.remove('open');toggle.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();
const zone=document.getElementById('dropzone'),picker=document.getElementById('photoInput'),grid=document.getElementById('galleryGrid');
function preview(files){[...files].filter(f=>f.type.startsWith('image/')).forEach(file=>{const reader=new FileReader();reader.onload=e=>{const img=document.createElement('img');img.src=e.target.result;img.alt='Pet photo added by visitor';grid.appendChild(img)};reader.readAsDataURL(file)})}
picker.addEventListener('change',e=>preview(e.target.files));
['dragenter','dragover'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.add('dragover')}));
['dragleave','drop'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.remove('dragover')}));
zone.addEventListener('drop',e=>preview(e.dataTransfer.files));
const list=document.getElementById('reviewList'),reviewForm=document.getElementById('reviewForm');
function showReview(r){const card=document.createElement('article'),stars=document.createElement('b'),p=document.createElement('p'),name=document.createElement('strong');stars.className='stars';stars.textContent='★'.repeat(+r.rating)+'☆'.repeat(5-(+r.rating));p.textContent='“'+r.message+'”';name.textContent='— '+r.name;card.append(stars,p,name);list.prepend(card)}
try{JSON.parse(localStorage.getItem('fgReviews')||'[]').forEach(showReview)}catch(e){}
reviewForm.addEventListener('submit',e=>{e.preventDefault();const r={name:document.getElementById('reviewName').value.trim(),rating:document.getElementById('rating').value,message:document.getElementById('reviewMessage').value.trim()};if(!r.name||!r.message)return;showReview(r);try{const all=JSON.parse(localStorage.getItem('fgReviews')||'[]');all.push(r);localStorage.setItem('fgReviews',JSON.stringify(all))}catch(e){}reviewForm.reset()});
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const v=id=>document.getElementById(id).value.trim();const msg=`Hello Furry & Guy!%0AName: ${encodeURIComponent(v('visitorName'))}%0APhone: ${encodeURIComponent(v('visitorPhone'))}%0APet: ${encodeURIComponent(v('petName')||'Not provided')}%0AService: ${encodeURIComponent(document.getElementById('serviceChoice').value)}%0AMessage: ${encodeURIComponent(v('enquiry'))}`;window.open('https://wa.me/916366336090?text='+msg,'_blank','noopener')});
