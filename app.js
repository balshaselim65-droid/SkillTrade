const PEOPLE=[{name:'Sara M.',teaches:'Photoshop',cat:'Design',wants:'Python',avail:'Weekends'},
{name:'Omar K.',teaches:'Excel',cat:'Coding',wants:'Guitar',avail:'Evenings'},
{name:'Lina A.',teaches:'Illustrator',cat:'Design',wants:'Spanish',avail:'Evenings'},
{name:'Nada H.',teaches:'Spanish',cat:'Languages',wants:'Excel',avail:'Weekdays'}];
const db=JSON.parse(localStorage.getItem('skilltrade'))||{account:null,balance:2,
history:[{date:'2026-11-01',partner:'Welcome credits',hours:2,type:'earned'}],
listings:[{id:1,type:'offer',title:'Python',cat:'Coding',desc:'Basics',avail:'Weekends'},{id:2,type:'need',title:'Photoshop',cat:'Design',desc:'Layers',avail:'Weekends'}],
sessions:[{id:3,with:'Omar K.',skill:'Python',date:'2027-01-10',time:'18:00',hours:1,role:'teach',status:'Pending'}],
reviews:{'Sara M.':[{by:'Omar K.',stars:5,text:'Very patient teacher.',date:'2026-11-10'}],'Omar K.':[{by:'Lina A.',stars:4,text:'Clear and on time.',date:'2026-11-12'}]},
messages:{},blocked:[]};
const save=()=>localStorage.setItem('skilltrade',JSON.stringify(db));
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const param=k=>new URLSearchParams(location.search).get(k);
const person=()=>PEOPLE.find(p=>p.name===param('name'))||PEOPLE[0];
const link=(page,n)=>page+'.html?name='+encodeURIComponent(n);
const rating=n=>{const r=db.reviews[n]||[];return r.length?'★ '+(r.reduce((a,x)=>a+x.stars,0)/r.length).toFixed(1)+' ('+r.length+')':'No reviews yet'};
const say=(t,good)=>{const m=$('#msg');m.textContent=t;m.className=good?'ok':'msg'};
const card=p=>`<div class="card person" data-cat="${p.cat}"><div class="av">${p.name[0]}</div><div class="body"><h3>${p.name}</h3><p class="tags"><span class="tag">Teaches ${p.teaches}</span><span class="tag want">Wants ${p.wants}</span></p><p class="meta"><span>${rating(p.name)}</span><span>${p.avail}</span></p><a class="btn" href="${link('profile',p.name)}">View profile</a></div></div>`;
const here=location.pathname.split('/').pop()||'index.html';
document.body.insertAdjacentHTML('afterbegin','<nav><a class="brand" href="index.html"><i></i>Skill Trade</a><div class="links">'+[['index','Home'],['login','Log in'],['browse','Browse'],['listings','My listings'],['profile','Profiles'],['request','Request'],['sessions','Sessions'],['wallet','Wallet'],['chat','Chat'],['review','Reviews']].map(([f,l])=>`<a href="${f}.html" class="${here===f+'.html'?'on':''}">${l}</a>`).join('')+'</div><a class="credits" href="wallet.html">'+db.balance+' credits</a></nav>');
