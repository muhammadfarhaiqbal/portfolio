const root=document.documentElement;
if(localStorage.theme)root.dataset.theme=localStorage.theme;
function toggleTheme(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.theme=root.dataset.theme}
document.addEventListener('DOMContentLoaded',()=>{
 const t=document.getElementById('theme'); if(t)t.onclick=toggleTheme;
 const c=document.getElementById('countdown');
 if(c){const target=new Date('2027-05-08T09:00:00+05:00');const tick=()=>{let d=Math.max(0,target-Date.now());let days=Math.floor(d/864e5),h=Math.floor(d/36e5)%24,m=Math.floor(d/6e4)%60;c.textContent=`${days} days ${h}h ${m}m`};tick();setInterval(tick,60000)}
 // MCQ
 let i=0,score=0;const q=document.getElementById('mcq');
 function renderQ(){if(!q)return;if(i>=MCQS.length){q.innerHTML=`<h3>Done! Score ${score}/${MCQS.length}</h3><button onclick="location.reload()">Try again</button>`;return}
  const m=MCQS[i];q.innerHTML=`<p class="eyebrow">Question ${i+1} of ${MCQS.length}</p><h3>${m.q}</h3>`+m.o.map((o,j)=>`<button class="option" data-j="${j}">${o}</button>`).join('')+`<p id="exp"></p>`;
  q.querySelectorAll('.option').forEach(b=>b.onclick=()=>{let j=+b.dataset.j;q.querySelectorAll('.option').forEach((x,k)=>{x.disabled=true;if(k===m.a)x.classList.add('correct')});if(j!==m.a)b.classList.add('wrong');else score++;document.getElementById('exp').innerHTML=m.e+` <br><br><button id="next">Next question →</button>`;document.getElementById('next').onclick=()=>{i++;renderQ()}})}
 renderQ();
 // Syllabus
 const list=document.getElementById('courses'),search=document.getElementById('search');
 function renderCourses(){if(!list)return;let term=(search.value||'').toLowerCase(),cat=document.querySelector('.pill.active')?.dataset.cat||'All';
  list.innerHTML=COURSES.filter(x=>(cat==='All'||x.cat===cat)&&x.name.toLowerCase().includes(term)).map(x=>`<article class="card"><p class="eyebrow">${x.cat}</p><h3>${x.name}</h3><p>${x.topics} topics · ${x.mcqs} practice MCQs</p><a class="btn" href="practice.html">Practice</a></article>`).join('')||'<p>No course found.</p>'}
 if(list){search.oninput=renderCourses;document.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{document.querySelectorAll('.pill').forEach(x=>x.classList.remove('active'));p.classList.add('active');renderCourses()});renderCourses()}
 // Formulas
 const fl=document.getElementById('formulas'),fs=document.getElementById('fsearch');
 function renderF(){if(!fl)return;let term=(fs.value||'').toLowerCase();fl.innerHTML=FORMULAS.filter(x=>x.join(' ').toLowerCase().includes(term)).map(x=>`<article class="card"><p class="eyebrow">${x[2]}</p><h3>${x[0]}</h3><p><code>${x[1]}</code></p><p><strong>Exam trap:</strong> ${x[3]}</p></article>`).join('')}
 if(fl){fs.oninput=renderF;renderF()}
});
