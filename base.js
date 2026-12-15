function entrance(){
if(!motion||$('cinema'))return
let el=document.createElement('div');el.id='cinema'
el.innerHTML='<div>Disha <i>Nagpal.</i><b>dn.</b></div><button>Skip intro →</button>'
document.body.append(el)
let t=el.querySelector('div')
t.animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:1000,fill:'both'})
t.querySelector('b').animate([{opacity:0},{opacity:1}],{duration:700,delay:1100,fill:'both'})
let intro=el.animate([{opacity:1},{opacity:0}],{delay:4000,duration:650,fill:'both'})
let effects=[...document.querySelectorAll('.lead,.intro,.book,#hint')].map((b,i)=>b.animate([{opacity:0,transform:'translateY(50px)'},{opacity:1,transform:getComputedStyle(b).transform}],{delay:4500+i*115,duration:660,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}))
intro.onfinish=()=>el.remove()
el.querySelector('button').onclick=()=>{effects.forEach(a=>a.cancel());el.remove()}
}
let logo=document.querySelector('header b')
logo.onclick=entrance;logo.title='Replay entrance';logo.tabIndex=0;logo.setAttribute('role','button');logo.onkeydown=e=>{if(e.key==='Enter')entrance()}
if(!sessionStorage.dnIntro){entrance();sessionStorage.dnIntro=1}
const jump=$('jump')
jump.innerHTML=order.map(i=>'<option value="'+i+'">'+names[i]+'</option>').join('')
jump.onchange=()=>{index=+jump.value;go(0,true)}
function go(n,ch=false){direction=n<page?-1:1;page=n;show(null,ch)}
let blank=()=>['','','']
issues[0][3]=Array.from({length:3},blank);issues[1][3]=Array.from({length:5},blank)
issues[3][3]=Array.from({length:4},blank);issues[2][3]=[blank()]
const row=(title,n,img='')=>'<button class="rowlink" onclick="go('+n+')">'+(img?'<img alt="" src="assets/'+img+'">':'')+title+'<span>→</span></button>'
const link=(title,id)=>'<a class="rowlink" target="_blank" rel="noopener" href="https://drive.google.com/file/d/'+id+'/view">'+title+'<span>↗</span></a>'
function layout(){
jump.value=index
article.className=''
const special=(k,h,body,cls='')=>{article.className='special '+cls;article.innerHTML='<small>'+k+'</small><h2>'+h+'</h2>'+body}
if(index===0)approvedBio()
if(index===1)approvedWork()
if(index===2)impact()
if(index===3)creative()
if(index===4)contact()
if(index!==3)article.querySelectorAll('img:not(button img)').forEach(photo=>{photo.tabIndex=0;photo.setAttribute('role','button');photo.onclick=()=>{$('large').src=photo.src;$('large').alt=photo.alt;$('zoom').showModal()};photo.onkeydown=e=>{if(e.key==='Enter')photo.click()}})
}
function tabs(a,b,fn,v){return '<div class="tabs">'+[a,b].map((s,i)=>'<button aria-pressed="'+(!!i===!!v)+'" onclick="'+fn+'('+i+')">'+s+'</button>').join('')+'</div>'}
function approvedBio(){
if(!page){article.className='bio'
article.innerHTML=`<div class="portraitWrap"><img src="assets/portrait-editorial.webp" alt="Disha Nagpal"></div><section><h2>A little more <i>about me.</i></h2><p>I've always been the person who notices the little things. The way a room changes when someone feels included, the words that make a message resonate, and the details that turn an ordinary experience into a memorable one.</p><p>I'm equal parts analytical thinker, creative storyteller and meticulous planner. I enjoy understanding why people make the choices they do just as much as I enjoy bringing ideas to life. Whether it's shaping a campaign, strengthening team dynamics, negotiating a partnership or creating experiences that make people feel valued, I'm drawn to opportunities that challenge me to think differently.</p><p class="signature">I like to understand the why, imagine the what if and figure out the how.</p></section>`
}else if(page===1){article.className='editorial travel';article.innerHTML=`<small>My journey</small><h2>Beyond borders. <i>Beyond comfort zones.</i></h2><div class="flight">
<svg viewBox="0 0 460 157" aria-label="Flight from New Delhi to Toronto" role="img">
<g fill="#f1c4c3" stroke="#a33657" stroke-width="1.3"><path d="M54 10L67 16 74 13 72 23 66 28 81 39 78 45 105 54 111 46 127 41 136 48 128 53 122 65 115 69 116 57 109 56 106 70 93 78 79 90 73 111 65 122 57 106 48 76 38 71 31 61 42 63 35 51 45 44 52 32 58 29 50 19Z"/>
<path d="M339 121V91H354V121H360V77H375V121H384L391 59H383V53H392L394 11 396 53H405V59H397L403 121H411V80H425V121H433V93H446V121Z"/></g>
<path id="route" d="M62 44Q229 -25 394 77" stroke="#a33657" stroke-width="1.6" stroke-dasharray="4 5" fill="none"/>
<g fill="#922747"><circle cx="62" cy="44" r="4"/><circle cx="394" cy="77" r="4"/>
<path d="M-14 -2H-5L-11 -15H-6L4 -2H14Q21 0 14 2H4L-6 15H-11L-5 2H-14L-18 6H-20L-18 0 -20 -6H-18Z"><animateMotion dur="4.2s" begin="0.2s" fill="freeze" rotate="auto" path="M62 44Q229 -25 394 77"/></path></g>
</svg></div><p class="signature">New Delhi gave me my roots. Toronto gave me room to grow.</p><div class="columns"><p>At 19, I moved across continents with a few suitcases, a university acceptance letter and an entire life to figure out. I knew what I wanted to study. I had no idea how many different versions of myself I was about to meet.</p><p>There was the student fascinated by human behaviour, the researcher working with young learners, the leader discovering how differently people need to be supported and the creative mind finding an unexpected love for marketing.</p><p>There was something particularly special about studying human behaviour while navigating one of the biggest transitions of my own life. The concepts I explored in the classroom, from identity and belonging to motivation and resilience, were quietly unfolding in my own experiences.</p><p>Somewhere along the way, the city I was learning to navigate became home, and the opportunities I once wondered whether I was ready for became experiences I could learn from, build on and carry forward.</p></div><p class="signature">I came here to understand people. Somewhere along the way, I got to know myself a little better, too.</p>`
if(!motion)article.querySelector('animateMotion').parentNode.remove()
}else{article.className='academic';article.innerHTML=`<section><img class="yulogo" src="https://www.yorku.ca/brand/wp-content/uploads/sites/386/2023/08/UB_Logos_2.png" alt="York University logo" onerror="this.style.display='none'"><small>Toronto, Canada · Class of 2026</small><h2>York University</h2><div class="credentials"><div><small>Degree</small><h3>Honours Bachelor of Arts, Psychology</h3></div><div><small>Concentration</small><h3>Counselling and Mental Health</h3></div><div><small>Certificate</small><h3>Counselling and Mental Health</h3></div><div><small>Academic distinction</small><h3>Dean’s Honour Roll</h3></div></div></section><figure><img src="assets/grad.webp" alt="Disha at York University convocation"></figure>`}}
const skillTags=t=>'<div class="skilltags">'+t.split('|').map(x=>'<span>'+x+'</span>').join('')+'</div>'
const projectHead=(k,t,q)=>'<small>'+k+'</small><h2>'+t+'</h2><p class="question">'+q+'</p>'
function approvedWork(){
article.className='editorial workpage'
if(!page){article.innerHTML=`<small>My Work</small><h2>Ideas <i>in Action.</i></h2><p class="question">Different challenges. Different audiences. One consistent approach: think strategically, create intentionally and deliver with purpose.</p><div class="directory">${row('A Seat at the Table.',1,'gala.webp')}${row('The Psychology of Persuasion.',2,'page-1.jpg')}${row('The Human Side of Leadership.',3,'thumb-leadership.webp')}${row('The Power of Participation.',4,'yic-published.jpeg')}</div>`;return}
if(page===1){article.innerHTML=projectHead('01 / Captus Press · Event Marketing','A Seat at <i>the Table.</i>','How do you make an impression before anyone even walks through the door?')+`<div class="columns"><p>Long before the first handshake, the work began with a negotiation.</p><p>Taking ownership of Captus Press's participation in the second annual Paralegal TownHall-iday Gala meant balancing commercial priorities, stakeholder expectations and creative decisions. It involved bringing authors and colleagues together around a shared vision for how the organisation would be represented.</p><p>Then came the psychology of the experience. What captures attention? What encourages conversation? What turns a moment of interest into a professional relationship?</p><p>From the selection of publications to the design of promotional materials and opportunities for continued engagement, every decision was shaped by the people we wanted to reach.</p></div><p class="signature">The most valuable part of having a seat at the table is knowing how to bring people to it.</p>`+skillTags('Commercial Negotiation|Stakeholder Engagement|Event Marketing|Relationship Management')+`<figure class="eventphoto"><img src="assets/gala.webp" alt="Disha with authors and Pauline"><figcaption>Representing Captus Press at the second annual Paralegal TownHall-iday Gala · December 2026</figcaption></figure>`}
if(page===2){article.innerHTML=projectHead('02 / Osgoode Hall Law School · Investor Protection Clinic','The Psychology of <i>Persuasion.</i>','What makes someone trust a stranger on the internet?')+`<p>A familiar name. A convincing message. An opportunity that sounds almost too good to miss.</p><p>Investment scams often begin with something remarkably human. <strong>Trust.</strong></p><div class="campaign" id="campaign"><button aria-label="Previous creative" onclick="slide(-1)">‹</button><img id="campaignImage" src="assets/page-3.jpg" alt="The Scam original campaign slide"><button aria-label="Next creative" onclick="slide(1)">›</button><small id="slideCount">01 / 04</small></div><div class="columns"><p>Drawing on my background in psychology, I developed <i>The Scam</i>, an episodic social media concept that explores the behavioural tactics behind investment fraud through relatable, everyday scenarios.</p><p>Each episode was designed to place the audience inside the experience, allowing them to encounter the warning signs through storytelling, suspense and visual communication.</p><p>The creative challenge was making investor protection education compelling enough to compete with the very content people were scrolling through.</p></div><p class="signature">If a scam can capture someone's attention in seconds, why shouldn't financial education?</p>`+skillTags('Behavioural Insights|Creative Direction|Social Media Strategy|Visual Storytelling')+'<a href="assets/Osgoode_The_Scam_Sample.pdf" target="_blank">Explore the campaign PDF ↗</a>'
slideIndex=0;let sx=0;let c=$('campaign');c.ontouchstart=e=>{sx=e.touches[0].clientX;e.stopPropagation()};c.ontouchend=e=>{let delta=sx-e.changedTouches[0].clientX;if(Math.abs(delta)>45)slide(Math.sign(delta));e.stopPropagation()};c.onwheel=e=>e.stopPropagation()
}
if(page===3){article.innerHTML=projectHead('03 / TUMI · People & Culture','The Human Side of <i>Leadership.</i>','What motivates one person might overwhelm another. So how do you lead both?')+`<div class="columns"><p>Working in luxury retail taught me that understanding people extends far beyond the customer experience. It begins with the people delivering it.</p><p>As an Associate Manager at TUMI, my responsibilities extended across the employee experience, from interviewing and onboarding new team members to supporting their development, managing performance and navigating interpersonal challenges.</p><p>My background in psychology shaped the way I approached leadership. Recognising individual differences, adapting communication styles and understanding the motivations behind behaviour became central to how I supported my team.</p></div><h3>Leadership in practice.</h3><div class="leadership">${[['Finding the right people','Recruitment, interviewing and recognising potential beyond previous experience.'],['Building confidence','Onboarding, training and helping new employees develop independence in their roles.'],['Navigating difficult conversations','Managing interpersonal conflict, providing constructive feedback and balancing empathy with accountability.'],['Bringing out the best in people','Understanding individual strengths, delegating responsibilities and supporting employee motivation and performance.']].map((v,j)=>'<details><summary><svg viewBox="0 0 100 100">'+art[[0,1,4,2][j]]+'</svg><span>0'+(j+1)+' · '+v[0]+'</span><b>+</b></summary><p>'+v[1]+'</p></details>').join('')}</div><p class="signature">People bring different strengths to the same team. Leadership is knowing what to do with them.</p>`+skillTags('Talent Acquisition|Employee Development|Conflict Resolution|Performance Management')}
if(page===4){article.innerHTML=projectHead('04 / Youth Impact Challenge · Community Engagement','The Power of <i>Participation.</i>','How do you inspire a generation to believe in the potential of its own ideas?')+`<div class="yic"><figure><img src="assets/yic-published.jpeg" alt="Published Instagram announcement by Youth Impact Challenge"><figcaption>Published on @youthimpactchallenge · Summer Innovation Challenge 2026</figcaption></figure><div><p>Young people are often encouraged to think differently. Far fewer are given the opportunity to do something with those ideas.</p><p>Through the 2026 Summer Innovation Challenge, I contributed to a youth-led initiative that encouraged emerging changemakers to explore solutions to real-world social and environmental challenges.</p><p>Working collaboratively with the marketing team, I developed social media creatives that translated the initiative's purpose into accessible, engaging visual communication. The creative process required understanding a younger audience, recognising what drives participation and communicating opportunities in a way that felt both aspirational and achievable.</p></div></div><p class="signature">Creativity becomes particularly powerful when it gives someone else the confidence to create.</p>`+skillTags('Community Engagement|Audience Insights|Creative Communication|Team Collaboration')}
}
let slideIndex=0
function slide(n){slideIndex=(slideIndex+n+4)%4;let im=$('campaignImage');im.src='assets/page-'+[3,4,5,6][slideIndex]+'.jpg';$('slideCount').textContent='0'+(slideIndex+1)+' / 04';if(motion)im.animate([{opacity:.5,transform:'translateX('+(n*12)+'px)'},{opacity:1,transform:'none'}],{duration:250})}
const creativeData=[
[
['feathers.webp','Feathers, Light and Guardianship','',[
'There is a particular hour of the day when sunlight finds its way through the curtains and turns these feathers into something almost magical.',
"Nature has its own beautiful way of expressing care. A bird shelters its young beneath its feathers, offering warmth, comfort and protection. Perhaps that's why this little corner of my home feels so special.",
'Between the craftsmanship of the vase and the softness of the feathers lies something deeply meaningful: the quiet comfort of knowing that someone is looking out for you.'
],'Sometimes, love looks like a safe place to land.'],
['threads.webp','Threads of Intention','',[
'A loose thread, a crooked stitch, a pattern slowly coming together. There is a certain poetry in making things with our hands.',
'Stitching offers a beautiful lesson in patience and perspective. A mistake can be undone, a tangled thread can be untangled, and even the smallest stitch contributes to something greater.',
'In a world that celebrates speed and productivity, this photograph captures the quieter satisfaction of creating at one’s own pace.'
],'Perhaps perfection was never the point. Perhaps the beauty lies in learning how to mend.'],
['flour.webp','Flour, Focus and Flow','',[
'A glass of milk, a few eggs, a resting spoon. Ordinary ingredients, arranged in shades of white, capture an extraordinary sense of calm.',
'Baking has always felt like a little escape into the psychology of flow. The world grows quieter as attention settles into measuring, mixing and creating. There is comfort in its precision and joy in its possibilities.',
'The monochromatic composition reflects that experience, where simplicity creates space for clarity and creativity.'
],'Somewhere between a spoonful of sugar and a dusting of flour, the mind finds its quiet.']
],[
['thumb-podcast.webp','Attached and Aroused','01 · PODCAST',[
'Why does intimacy bring some people closer while leaving others searching for distance? Why can the same connection feel reassuring to one person and overwhelming to another?',
'Through the lens of attachment theory, this podcast explores the fascinating relationship between emotional intimacy, sexual desire and our need for connection. Bringing psychological research into the world of modern dating, it invites listeners to reconsider the patterns that shape their relationships.'
],'Perhaps understanding how we love begins with understanding why we love the way we do.','1DHuTYREdxUJHV8lvezayC3JFZJIA4feO','Listen to the podcast'],
['thumb-myth.webp','The Lie Behind the Lie Detector','02 · MYTHBUSTER',[
'A racing heartbeat. Sweaty palms. A moment of hesitation. Are these signs of deception or simply signs of being human?',
'Popular culture has made the lie detector synonymous with uncovering the truth. This video challenges that perception by exploring the psychology of physiological arousal, anxiety and the limitations of polygraph testing.',
'It raises a particularly interesting question about the consequences of mistaking human emotion for evidence of dishonesty.'
],'When fear and deception can look so similar, how confidently can we claim to know the truth?','1KQ8SiJAMf4Xq3Ik21npw9Iyllrfi0epD','Watch the video'],
['thumb-frame.webp','Beyond the Frame','03 · PHOTOVOICE',[
'Every photograph captures a moment, but its meaning can change depending on who is looking at it.',
'Using the SHOWED framework, this photovoice project translates psychological research concepts into visual storytelling. From questioning assumptions to distinguishing correlation from causation, each photograph offers an opportunity to examine how perspective influences interpretation.',
'It explores the relationship between observation, evidence and the conclusions we draw about the world around us.'
],'Sometimes, changing the questions we ask changes everything we see.','1qm9DvF9GQIalXXqk1dvwPAB-oJMpT3Vt','Explore the project']
],[
['thumb-relationship.webp','Impact of Social Media on Communication and Emotion in Long Distance Relationships','01 · PSYCHOLOGY OF INTIMATE RELATIONSHIPS',[
'Can a goodnight text carry the same emotional weight as a face-to-face conversation? Can technology bridge physical distance while simultaneously creating emotional distance?',
'This research proposal explores how digital platforms such as WhatsApp, FaceTime and Instagram influence communication, emotional intimacy, loneliness and anxiety in long-distance relationships.',
'Developed through the lens of relationship psychology, it examines how technology shapes the ways people express affection, navigate uncertainty and maintain meaningful connections across borders.'
],'In a world where connection is only a click away, what does it truly mean to feel close to someone?','1pV05av-NEZIpDWl6Q51bmj6A6PQIbHER','Read the paper'],
['thumb-adolescent.webp','The Psychological Impact of Social Media on Adolescent Development','02 · DEVELOPMENTAL PSYCHOLOGY',[
'What happens when the search for identity unfolds in a world where approval can be measured in likes, views and followers?',
'Drawing on the developmental theories of Erik Erikson and Jean Piaget, this paper explores how social media influences identity formation, peer relationships and psychological well-being during adolescence.',
'It connects established psychological theories with contemporary questions about social comparison, self-perception and the pursuit of validation in an increasingly digital world.'
],'When growing up becomes a public experience, how does it shape the person we are becoming?','11T20qsyY1bPFNlmKdj2KQsj4JRUC6yDe','Read the paper']
]]
function creative(){
article.className='editorial creativeEditorial'
if(!page){article.innerHTML='<small>Creative Corner</small><h2>A different way <i>of seeing things.</i></h2><p class="question">Through photography, storytelling and research, I explore the extraordinary within the ordinary.</p><div class="directory">'+row('Capture Chronicles',1,'thumb-capture.webp')+row('The Critical Arc',2,'thumb-critical.webp')+row('Words on Paper',3,'thumb-words.webp')+'</div>';return}
const head=[['Capture <i>Chronicles.</i>','Finding meaning in the moments we often overlook.'],['The Critical <i>Arc.</i>','Exploring human behaviour, one perspective at a time.'],['Words on <i>Paper.</i>','Where curiosity meets evidence.']][page-1]
article.innerHTML='<button class="sectionback" onclick="go(0)">← Creative Corner</button><h2>'+head[0]+'</h2><p class="question">'+head[1]+'</p>'+creativeData[page-1].map(([pic,title,label,paras,closing,id,cta],i)=>'<div class="collectionSpread '+(i%2?'reverse':'')+'"><figure><img src="assets/'+pic+'" alt="'+title+'">'+(page===1?'<figcaption>Original photography</figcaption>':'')+'</figure><div class="collectionText">'+(label?'<small>'+label+'</small>':'')+'<h3>'+title+'</h3>'+paras.map((p,j)=>'<p'+(id&&!j?' class="project-question"':'')+'>'+p+'</p>').join('')+'<p class="signature">'+closing+'</p>'+(id?'<a class="action" target="_blank" rel="noopener" href="https://drive.google.com/file/d/'+id+'/view">'+cta+' ↗</a>':'')+'</div></div>').join('')
}
const impacts=[
['29.9%','More value. Less spend.','Sponsorship cost savings secured through strategic negotiation.',29.9,'percent'],
['~$1,563','From outreach to orders.','Seven textbook bundle orders through targeted outreach, valued at approximately $1,563 at listed prices.',1563,'money'],
['~26%','An email worth responding to.','18 educator responses and five eReview accesses from approximately 70 personalised outreach emails.',26,'approx']
]
let impactObserver
function impact(){
article.className='editorial impact'
article.innerHTML='<h2>A Measure of <i>Impact.</i></h2><p class="question">The numbers, the milestones and the moments that made a difference.</p><div class="impactlist">'+impacts.map(([formatted,title,description],i)=>'<div class="impactrow" data-impact="'+i+'"><div class="impactnum">'+formatted+'</div><div class="impacttext"><h3>'+title+'</h3><p>'+description+'</p></div></div>').join('')+'</div><div class="endorsement"><small>A perspective from my team</small><div class="quoteMark">“</div><blockquote>Disha was a great asset to the team &amp; especially on our marketing end. She did graphic design work on our social media end, and often approached tasks with creativity and care. She\'s also a strong communicator &amp; made some invaluable contributions. We\'re very grateful to have had her join us at YIC!</blockquote><strong>Shitangshu Roy</strong><small>The Youth Impact Challenge · July 2026</small></div>'
if(!motion)return
if(impactObserver)impactObserver.disconnect()
impactObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;impactObserver.unobserve(e.target)
if(e.target.classList.contains('endorsement')){e.target.animate([{opacity:.1,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:750});return}
let i=+e.target.dataset.impact,[formatted,,,value,type]=impacts[i],num=e.target.querySelector('.impactnum'),text=e.target.querySelector('.impacttext');let start=performance.now()+300
text.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:500,delay:650,fill:'backwards'})
requestAnimationFrame(function tick(t){if(!num.isConnected)return;let q=Math.min(1,Math.max(0,(t-start)/1300)),v=value*(1-(1-q)**3);num.textContent=q===1?formatted:type==='percent'?v.toFixed(1)+'%':type==='money'?'~$'+Math.round(v).toLocaleString('en-CA'):'~'+Math.round(v)+'%';if(q<1)requestAnimationFrame(tick)})
})},{root:$('spread'),threshold:.28});article.querySelectorAll('.impactrow,.endorsement').forEach(x=>impactObserver.observe(x))
}
function contact(){
article.className='special letter';article.innerHTML='<small>New Delhi · Toronto</small><h2>You’ve seen the pages.<br><i>Now imagine the possibilities.</i></h2><svg viewBox="0 0 100 100" aria-hidden="true">'+art[4]+'</svg><p>Every page you’ve explored reflects a piece of who I am, how I think and what I can bring to the table.</p><p>What excites me most is the opportunity to bring these perspectives together, contribute to something bigger and create meaningful change alongside people who believe in the power of ideas.</p><p class="signature">The portfolio ends here. The possibilities don’t.</p><b>Disha Nagpal</b><div><a class="action" href="mailto:dishanagpal73@gmail.com">Let’s Start a Conversation</a><a class="action" href="assets/Disha_Nagpal_Resume.pdf" target="_blank">View Résumé ↗</a></div><a class="emailtext" href="mailto:dishanagpal73@gmail.com">dishanagpal73@gmail.com</a>'
if(motion)article.querySelector('svg').animate([{transform:'translateY(18px) scale(.75)',opacity:.1},{transform:'none',opacity:1}],{delay:600,duration:700,fill:'backwards'})
}
let scrollNote=document.createElement('button');scrollNote.id='scrollNote';scrollNote.textContent='Scroll to continue ↓';scrollNote.onclick=()=>$('spread').scrollBy({top:$('spread').clientHeight*.65,behavior:motion?'smooth':'auto'});$('controls').insertBefore(scrollNote,$('next'))
function updateScrollHint(){requestAnimationFrame(()=>scrollNote.hidden=$('spread').scrollHeight-$('spread').clientHeight-$('spread').scrollTop<12)}
$('spread').addEventListener('scroll',updateScrollHint,{passive:true});window.addEventListener('resize',updateScrollHint)
