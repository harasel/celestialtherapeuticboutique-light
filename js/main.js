(()=>{
const U='https://celestialtherapeuticboutique.com/wp-content/uploads/',S='https://stan.store/CelestialSoulAcademy/p/',O='https://celestialtherapeuticboutique.com/';
const star='<svg viewBox="0 0 40 40" fill="none" stroke="#B79A5B" stroke-width="1.4" aria-hidden="true"><path d="M20 3c1.5 9 4.5 14 14 17-9.5 3-12.5 8-14 17-1.5-9-4.5-14-14-17 9.5-3 12.5-8 14-17z"/><circle cx="20" cy="20" r="3"/></svg>';
const full=u=>u.startsWith('http')?u:S+u;
const NAV=[['Home','index.html'],['About','about.html'],['Services','services.html'],['Programs','programs.html'],['Resources','resources.html'],['Contact','contact.html']];
const SOC=[['Facebook','https://www.facebook.com/profile.php?id=61572049317370'],['YouTube','https://www.youtube.com/@crystallinesoul4965'],['Instagram','https://www.instagram.com/p/DFRpBjntFR7/?utm_source=ig_web_copy_link'],['Telegram','https://t.me/WizeowlDori'],['WhatsApp','https://wa.me/qr/6BGDSEEDF722J1']];
// [title, image, description, booking slug/url, featured]
const ONE=[
['1:1 General Multidimensional Therapeutic Session','2025/01/Screenshot-2025-01-27-034331.jpg','Channeling, energy healing, light language and guidance from your higher self, tailored to what you need in the moment.','11-general-multidimensional-therapeutic-session-',1],
['Private Personal Mentorship & Coaching','2026/08/Screenshot-2026-08-03-005702.jpg','One-on-one coaching for your personal, professional or spiritual goals.','private-personal-mentorship--coaching-wdr-dorie',1],
['Quantum Healing Hypnosis Technique® (QHHT®)','2025/01/WhatsApp-Image-2025-01-25-at-05.51.18_482c6529.webp','Deep relaxation to explore past lives and limiting beliefs, with a certified Level II QHHT® practitioner.','quantum-healing-hypnosis-technique-qhht-cki5txvw'],
['Astral Akashic Hypnotherapy Session®','2025/01/WhatsApp-Image-2025-01-25-at-05.46.45_c44f765b.webp','Seven practices in one session to explore and release subconscious blockages through the Akashic records.','astral-akashic-hypnotherapy-session'],
['Beyond Quantum Healing (BQH)','2025/01/Screenshot-2025-01-29-014253.jpg','Hypnosis, energy healing and spiritual exploration, developed by Candace Craw-Goldman.','beyond-quantum-healing-bqh'],
['Galactic Akashic Records Reading (GARC)','2026/08/Screenshot-2026-08-03-002017.jpg','A channeled reading and energy clearing for starseed awakening.','galactic-akashic-records-reading-garc'],
['Ancient Lyran – Crystalline Soul Healing® Session','2026/08/Screenshot-2026-08-03-002523.jpg','An alchemical healing template, developed by Jamye Price, that works with the soul through your Higher Self.','ancient-lyran--crystalline-soul-healing-session'],
['Star Magic Healing® Experience','2026/08/Screenshot-2026-08-03-005235.jpg','Multidimensional energy healing with a certified Level I, II and III Star Magic practitioner.',O+'1-1Session'],
['King Tut of Sirius™ Crystal Skull Reading','2026/08/Screenshot-2026-08-08-124247.jpg','A reading inspired by Dr. Dorie’s connection with the crystal skull known as King Tut.','king-tut-of-sirius-crystal-skull-reading-'],
['Sound Healing Session','2025/01/Screenshot-2025-01-27-035036.jpg','A live, customized session with crystal singing bowls to balance the chakras.','sound-healing-session-zyqcr1t3'],
['Reiki Healing Session','2025/01/Untitled-5.webp','One hour, online or in person, with a Usui Reiki Level IV Master Teacher.','reike-healing-session--1-hr-online--in-person'],
['Personalized Light Language Healing Session','2025/01/Untitled-2.webp','Channeled light language through voice, hands or movement, with activation codes.','personalized-light-language-healing-session'],
['Psychic/Spirit Mediumship Sessions','2025/01/Untitled-3.webp','Messages, guidance and closure through clairvoyance, clairaudience, clairsentience and mediumship.','psychicspirit-mediumship-sessions'],
['Pet/Animal Companion Reading Sessions','2025/01/IMG_0596-scaled.jpeg','A heart-to-heart connection with your animal companion.','petanimal-companion-reading-sessions']];
const GRP=[
['Family Constellation Group Healing','2025/01/Screenshot-2025-01-27-042722.jpg','A systemic approach to hidden patterns, ancestral influences and unresolved experiences that shape relationships and life path.','cardinal-method-family-constellations-group',1],
['Galactic Akashic Starseed Family Constellations®','','An original modality founded by Dr. Dorie that brings psychology, Family Constellations and Akashic perspectives together.','galactic-akashic-constellations--group--11'],
['Thematic Group Hypnotherapy Meditations','2025/01/Screenshot-2025-01-27-042942.jpg','Guided hypnotic journeys around one intention, such as releasing fear, healing the inner child or reducing stress.','thematic-group-hypnotherapy-meditations',1]];
const CRS=[
['Colour Therapy','2026/07/Screenshot-2026-07-28-231013.jpg','How colour can influence mood, emotions, energy, behaviour and living environment.','colour-therapy'],
['Psychic Medium Awakening Practitioner Course','2026/07/Screenshot-2026-07-28-231556.jpg','A structured, responsible path into mediumship development.','certified-mediumship-gifts-activation-practitioner'],
['Fundamentals and Theories of Family Constellations','2026/08/WhatsApp-Image-2026-08-07-at-16.38.05.jpeg','A foundation in the theories, principles and systemic dynamics behind the approach.','fundamentals-and-theories-of-family-constellations'],
['Certified Course to Become an Inner Child Healer','2026/07/Screenshot-2026-07-28-232350.jpg','An online course you move through module by module.','certified-course-to-become-an-inner-child-healing-'],
['Certified Course in Akashic Records','2026/07/Screenshot-2026-07-28-232746.jpg','Akashic Records through meditation, intuition and self-discovery.','certified-course-in-akashic-records'],
['Soul Retrieval and Shamanic Practice','2026/07/Screenshot-2026-07-28-233119.jpg','Soul retrieval principles through meditation, ethics and self-discovery.','certified-course-to-become-a-soul-retrieval-practi'],
['Lucid Dream Facilitator','2026/07/Screenshot-2026-07-28-233727.jpg','Safe lucid dreaming techniques through mindfulness and dream awareness.','lucid-dream-facilitator']];
const BK=[
['The Holographic Multidimensional Soul','2026/07/9798992459432_p0.webp','Explore the interconnected nature of your existence, where past, present and future converge.','https://www.barnesandnoble.com/w/the-holographic-multidimensional-soul-dorie-le-sieur/1147096583?ean=9798992459432','Book one'],
['Healing Multidimensional Trauma','2026/07/9798992459494_p0.webp','An integrative approach for therapists, facilitators and seekers to break cycles of inherited pain.','https://www.barnesandnoble.com/w/healing-multidimensional-trauma-integrating-internal-family-systems-dorie-le-sieur/1147848238?ean=9798992459494','Book two'],
['Galactic Akashic Starseed Family Constellations®','2026/07/9798992459487_p0.webp','The healing paradigm created by Dr. Dorie, drawing together psychology, constellation work and soul remembrance.','https://www.barnesandnoble.com/w/galactic-akashic-starseed-family-constellations-dorie-le-sieur/1150767165?ean=9798992459487','Book three']];
const ART=[
['5 Ways Healers Can Hold Boundaries — Without Closing Their Hearts','January 2, 2026 • 7 min read','For therapists, healers and coaches who care deeply and need ways to hold boundaries without closing their hearts.','https://medium.com/@Dr.Dorie/5-ways-healers-can-hold-boundaries-without-closing-their-hearts-3e10b8b8f909'],
['Why We Judge Luxury: The Ancestral Roots of Scarcity, Beauty-Shame, and the Fear of Abundance','December 10, 2025 • 6 min read','On why abundance is celebrated on the surface yet often punished in the body.','https://medium.com/@Dr.Dorie/why-we-judge-luxury-the-ancestral-roots-of-scarcity-beauty-shame-and-the-fear-of-abundance-4cefdc95a45a'],
['Spiritual Discernment: Healing the Karmic Memory of False Light and Remembering the Wisdom Within','June 18, 2026 • 8 min read','A look at the growing interest in meditation, energy healing and consciousness studies, and the role of discernment.','https://medium.com/@Dr.Dorie/spiritual-discernment-healing-the-karmic-memory-of-false-light-and-remembering-the-wisdom-within-8b8099e36e77']];
const MED=[
['Healing Across Galaxies: An Interview with Dr. Dorie Le Sieur','2026/10/IMG_0729.jpeg','Featured bio and interview in Awakened Magazine.','https://awakenedmagazine.com/healing-across-galaxies-from-air-force-nurse-to-intergalactic-channel-an-interview-with-dr-dorie-le-sieur/'],
['InterGalactic Wisdom by Dr. Dorie (YouTube)','','Channeled and inspirational videos, podcast appearances and interviews.','https://www.youtube.com/@InterGalacticWisdomByDrDorie/featured'],
['Featured in the Awakened Wisdom Oracle Deck','2026/08/Screenshot-2026-08-08-125217.jpg','Dr. Dorie is featured in the Awakened Wisdom Oracle Deck.',O+'publications/']];
const ext=h=>h.startsWith('http')?' target="_blank" rel="noopener"':'';
const card=(x,href,lab)=>`<article class="card">${x[1]?`<img src="${U+x[1]}" alt="" loading="lazy">`:`<div class="ph">${star}</div>`}<div><h3>${x[0]}</h3><p>${x[2]}</p><a class="more" href="${href}"${ext(href)}>${lab}</a></div></article>`;
const R={
svc:()=>[...ONE,...GRP].filter(x=>x[4]).map(x=>card(x,'services.html','Learn more')).join(''),
one:()=>ONE.map(x=>card(x,full(x[3]),'Book on Stan Store')).join(''),
grp:()=>GRP.map(x=>card(x,full(x[3]),'Book on Stan Store')).join(''),
crs:n=>CRS.slice(0,n).map(x=>card(x,full(x[3]),'View course')).join(''),
bk:()=>BK.map(b=>`<article class="book"><img src="${U+b[1]}" alt="Cover of ${b[0]}" loading="lazy"><small>${b[4]}</small><h3>${b[0]}</h3><p>${b[2]}</p><a class="more" href="${b[3]}" target="_blank" rel="noopener">Explore the book</a></article>`).join(''),
art:()=>ART.map(a=>`<article class="card"><div class="ph s">${star}</div><div><small>${a[1]}</small><h3>${a[0]}</h3><p>${a[2]}</p><a class="more" href="${a[3]}" target="_blank" rel="noopener">Read on Medium</a></div></article>`).join(''),
med:()=>MED.map(x=>card(x,x[3],'Open')).join('')};
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&e.target.dataset.keep===undefined)e.target.style.display='none'},true);
document.querySelectorAll('[data-r]').forEach(el=>el.innerHTML=R[el.dataset.r](+el.dataset.n||99));
const cur=location.pathname.split('/').pop()||'index.html';
document.querySelector('header.site').innerHTML=`<div class="wrap bar"><a class="brand" href="index.html" aria-label="Dr. Dorie Le Sieur, home">${star}<span><b>Dr. Dorie Le Sieur, PsyD</b><small>Integrative Wellness</small></span></a><button class="toggle" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Primary"><ul>${NAV.map(n=>`<li><a href="${n[1]}"${n[1]===cur?' aria-current="page"':''}>${n[0]}</a></li>`).join('')}</ul><a class="btn" href="contact.html">Get in touch</a></nav></div>`;
const nav=document.getElementById('nav'),tg=document.querySelector('.toggle');
tg.onclick=()=>{const o=nav.classList.toggle('open');tg.setAttribute('aria-expanded',o);tg.textContent=o?'Close':'Menu'};
document.querySelector('footer.site').innerHTML=`<div class="wrap"><div class="foot"><div><h3>Dr. Dorie Le Sieur, PsyD, MBA</h3><p>Integrative Wellness. Psychology and consciousness, brought together with compassion and curiosity.</p></div><div><h3>Explore</h3><ul>${NAV.map(n=>`<li><a href="${n[1]}">${n[0]}</a></li>`).join('')}</ul></div><div><h3>Connect</h3><ul>${SOC.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul></div></div><p class="fine">© ${new Date().getFullYear()} Dr. Dorie Le Sieur. <a href="${O}session-legal-disclaimer-terms" target="_blank" rel="noopener">Read the session disclaimer and terms</a>. Redesign proposal; content sourced from celestialtherapeuticboutique.com.</p></div>`;
const hd=document.querySelector('header.site');addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>8),{passive:true});
const f=document.getElementById('cf');
if(f)f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
const chk=(id,t)=>{const i=f[id],er=document.getElementById(id+'E'),bad=!t(i.value.trim());er.textContent=bad?i.dataset.msg:'';i.setAttribute('aria-invalid',bad);if(bad)ok=false};
chk('name',v=>v.length>1);chk('email',v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));chk('msg',v=>v.length>9);
const m=document.getElementById('fm');m.style.display=ok?'block':'none';
if(ok){m.textContent='Form check passed. This is a front-end preview only: no message was sent. A backend or form service must be connected before it can deliver messages.';f.reset()}});
})();
