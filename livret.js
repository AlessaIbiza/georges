// Mon livret du mois : Georges relit le mois (engagements, manifestations, rêves, intuitions, gratitudes)
// et écrit un petit livret. Tout se calcule ici, sur le téléphone : rien n'est envoyé nulle part.
(function(){
"use strict";
const L=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}};
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const pick=(arr,seed)=>arr[Math.abs(seed)%arr.length];
const RITS=[["matin","le réveil du corps"],["marche","la marche en pleine nature"],["action","la bonne action généreuse"],["joie","le moment de joie avec toi"],["soir","le soir, te poser et écrire"]];

// Les symboles des rêves, lus comme je les lis : l'inconscient parle en images
const SYMB=[
 [/\b(eau|mer|ocean|vague|riviere|lac|pluie|nager|piscine|plage)\b/,"l'eau","L'eau, c'est ton monde émotionnel. Calme, tu es en paix avec ce que tu ressens. Agitée, quelque chose demande à être pleuré, dit ou libéré."],
 [/\b(vol|voler|volais|vole|ciel|avion|ailes?|planer)\b/,"voler","Voler, c'est ton âme qui se souvient qu'elle est libre. Tu es en train de dépasser une limite que tu croyais réelle."],
 [/\b(tomb\w*|chute|chuter|vide|precipice)\b/,"la chute","Tomber, c'est la peur de perdre le contrôle. Souvent, c'est juste le signe que tu lâches enfin quelque chose que tu tenais trop fort."],
 [/\b(maison|appartement|chambre|piece|pieces|grenier|cave)\b/,"la maison","La maison, c'est toi. Chaque pièce est une partie de toi : une pièce inconnue, c'est une partie de toi que tu découvres."],
 [/\b(chien|chat|animal|animaux|loup|cheval|oiseau|georges)\b/,"un animal","Un animal dans tes rêves, c'est ton instinct, ta part sauvage, celle qui sait avant toi. Écoute ce qu'il faisait : c'est ce que ton instinct te demande."],
 [/\b(serpent|serpents)\b/,"le serpent","Le serpent, c'est la transformation : la mue, la renaissance. Quelque chose en toi change de peau."],
 [/\b(poursui\w*|courir|fuir|fuyais|fuite|cours)\b/,"la fuite","Être poursuivie, c'est fuir une émotion qu'on ne veut pas regarder. Retourne-toi dans ton prochain rêve : elle a souvent juste besoin d'être vue."],
 [/\b(mort|mourir|enterrement|deces|cercueil)\b/,"la mort","Rêver de mort, c'est rarement la mort. C'est une fin, un cycle qui se ferme pour qu'un autre commence."],
 [/\b(bebe|enfant|naissance|enceinte|accouch\w*)\b/,"l'enfant","Un bébé, un enfant, c'est un projet qui naît, ou ton enfant intérieur qui veut jouer. Il demande de l'attention."],
 [/\b(feu|flamme|incendie|bruler|brule)\b/,"le feu","Le feu, c'est ta passion, ta colère ou ta transformation. Il purifie : ce qui brûle laisse la place au neuf."],
 [/\b(porte|portes|portail|cle|cles|serrure)\b/,"la porte","Une porte, c'est un passage. Ouverte, une opportunité t'attend. Fermée, tu n'es peut-être pas encore prête, et c'est ok."],
 [/\b(voiture|conduire|route|train|bus|chemin|perdue|perdu)\b/,"le chemin","La route, c'est la direction de ta vie. Qui conduisait ? Si ce n'était pas toi, c'est le moment de reprendre le volant."],
 [/\b(dents?|cheveux|nue|miroir)\b/,"l'image de soi","Les dents, les cheveux, le miroir : c'est l'image que tu donnes, la peur du regard des autres. Tu es en train de changer de peau."],
 [/\b(ex|amoureux|amour|baiser|embrass\w*|mariage|couple)\b/,"l'amour","L'amour dans un rêve parle souvent de toi : la partie de toi que tu aimes, ou celle que tu cherches à retrouver chez l'autre."],
 [/\b(ecole|examen|prof|classe|retard)\b/,"l'examen","L'école, l'examen, le retard : la peur d'être jugée, de ne pas être prête. Tu l'es plus que tu ne le crois."],
 [/\b(lumiere|soleil|etoiles?|lune|arc-en-ciel)\b/,"la lumière","La lumière, les étoiles, la lune : ton âme te montre que tu es guidée. C'est un très beau signe."],
 [/\b(foret|arbre|arbres|jardin|fleurs?|montagne|nature)\b/,"la nature","La forêt, la nature : c'est ton retour à l'essentiel, à ce qui est vivant en toi. Tu te reconnectes."],
 [/\b(argent|billets|tresor|or|bijoux)\b/,"l'abondance","L'argent, le trésor : ta valeur. Ton inconscient te dit que tu mérites de recevoir."]];
const DUR=/\b(peur|peurs|angoiss\w*|triste|tristesse|pleur\w*|seule?|fatigu\w*|epuis\w*|colere|mal|difficile|dur|stress\w*|perdu|perdue|abandon\w*|rupture|manque|doute|doutes|honte|crise|souffr\w*)\b/;
const STOP=new Set("je tu il elle on nous vous ils elles le la les un une des de du au aux et ou mais donc or ni car que qui quoi dont ce cet cette ces mon ma mes ton ta tes son sa ses notre nos votre vos leur leurs me te se moi toi lui en y ne pas plus tres bien tout tous toute toutes avec pour par sur dans sous chez a est suis es sont etre avoir ai as avait fait faire comme si quand aussi encore deja jour aujourd hui c l d j m n s t qu ca cela ceci etait va vais vas alors puis meme sans entre vers apres avant peu beaucoup trop rien chose choses".split(" "));
function topWords(texts,n){const c={};texts.forEach(t=>norm(t).replace(/[^a-z\s-]/g," ").split(/\s+/).forEach(w=>{if(w.length>3&&!STOP.has(w))c[w]=(c[w]||0)+1}));
 return Object.entries(c).filter(([,v])=>v>1).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([w])=>w);}


// Accord masculin quand la personne a dit « Je suis un Gardien »
function accord(h){if(GX("f","m")!=="m")return h;
 [["une Gardienne","un Gardien"],["Gardienne","Gardien"],["Ma chère","Mon cher"],["quand elle ne s'en rend","quand il ne s'en rend"],["Tu es venue","Tu es venu"],["tu es revenue","tu es revenu"],["prête","prêt"],["jugée","jugé"],["guidée","guidé"],["poursuivie","poursuivi"],["être vue","être vu"],["être surprise","être surpris"],["pas seule","pas seul"]].forEach(([a,b])=>{h=h.split(a).join(b)});return h}
function build(ym){
 const vh=L("vivant",{})||{};const [Y,M]=ym.split("-").map(Number);
 const days=Object.keys(vh).filter(k=>k.startsWith(ym)).sort();
 const D=k=>vh[k]||{};
 const nbJours=new Date(Y,M,0).getDate();
 const actifs=days.filter(k=>{const d=D(k);return RITS.some(([r])=>d[r])||d.voeu||d.msg||d.reve||(d.grat||[]).some(x=>x&&x.trim())});
 const ritCount=RITS.map(([r,lab])=>[r,lab,days.filter(k=>D(k)[r]).length]);
 const pleins=days.filter(k=>RITS.every(([r])=>D(k)[r])).length;
 let best=0,cur=0;for(let i=1;i<=nbJours;i++){const k=ym+"-"+String(i).padStart(2,"0");if(RITS.every(([r])=>D(k)[r])){cur++;best=Math.max(best,cur)}else cur=0}
 const voeux=days.filter(k=>D(k).voeu&&D(k).voeu.trim()).map(k=>({k,t:D(k).voeu.trim(),ok:D(k).voeuOk}));
 const reves=days.filter(k=>D(k).reve&&D(k).reve.trim()).map(k=>({k,t:D(k).reve.trim()}));
 const msgs=days.filter(k=>D(k).msg&&D(k).msg.trim()).map(k=>({k,t:D(k).msg.trim()}));
 const grats=[];days.forEach(k=>(D(k).grat||[]).forEach(g=>{if(g&&g.trim())grats.push(g.trim())}));
 const syncs=days.filter(k=>D(k).sync).length;
 const tama=L("georges_tama",{})||{};
 const seed=days.length*7+voeux.length*3+reves.length;
 const dl=k=>{const x=new Date(k+"T12:00:00");return x.getDate()+" "+MOIS[x.getMonth()]};
 const MNOM=MOIS[M-1],MSUIV=MOIS[M%12];

 // les symboles qui reviennent dans les rêves
 const sym=[];SYMB.forEach(([re,nom,txt])=>{const n=reves.filter(r=>re.test(norm(r.t))).length;if(n)sym.push([nom,txt,n])});sym.sort((a,b)=>b[2]-a[2]);
 // les moments durs
 const durs=[...msgs,...reves].filter(x=>DUR.test(norm(x.t)));
 const motsI=topWords(msgs.map(m=>m.t),6);
 const motsG=topWords(grats,6);
 const ritSorted=ritCount.slice().sort((a,b)=>b[2]-a[2]);
 const fort=ritSorted[0],faible=ritSorted[ritSorted.length-1];
 const ouverts=voeux.filter(v=>!v.ok),faits=voeux.filter(v=>v.ok);

 const P=[];
 // une liste longue se range sur plusieurs pages, rien n'est coupé
 const pages=(kick,h2,intro,items,n,cls)=>{for(let i=0;i<items.length;i+=n){P.push(`<section class="lv-page"><p class="lv-kick">${kick}${i?" (suite)":""}</p>${i?"":`<h2>${h2}</h2>${intro}`}<ul class="lv-list${cls?" "+cls:""}">${items.slice(i,i+n).join("")}</ul></section>`)}};
 const nuits=days.filter(k=>D(k).nuit&&D(k).nuit.q&&String(D(k).nuit.q).trim()).map(k=>{const nx=new Date(new Date(k+"T12:00:00").getTime()+864e5);const k2=nx.getFullYear()+"-"+String(nx.getMonth()+1).padStart(2,"0")+"-"+String(nx.getDate()).padStart(2,"0");return {k,q:String(D(k).nuit.q).trim(),rv:(vh[k2]&&vh[k2].reve||"").trim()}});
 // couverture
 P.push(`<section class="lv-page lv-cover"><div class="lv-star">✦</div><p class="lv-kick">Mon livret du mois</p><h1>${esc(MNOM.replace(/^./,c=>c.toUpperCase()))} ${Y}</h1><p class="lv-sub">Écrit pour toi par Georges, avec tout ce que tu as vécu, rêvé et semé ce mois-ci.</p><div class="lv-paw">🐾</div></section>`);
 // le mot de Georges
 const intro=actifs.length>=20?`Tu as été là presque tous les jours : ${actifs.length} jours sur ${nbJours}. Tu sais ce que ça veut dire ? Que tu as choisi de t'occuper de toi, encore et encore. C'est ça, être une Gardienne.`
  :actifs.length>=8?`Tu es venue me voir ${actifs.length} jours ce mois-ci. Pas tous les jours, et c'est très bien comme ça : la vie n'est pas une ligne droite. Chaque fois que tu es revenue, tu as repris ton pouvoir.`
  :actifs.length?`On s'est vus ${actifs.length} jour${actifs.length>1?"s":""} ce mois-ci. Je ne te juge pas, jamais. Je suis juste heureux de chaque moment que tu t'es offert. Le mois prochain, on fait un pas de plus, ensemble.`
  :`Ce mois-ci, on ne s'est presque pas vus. Ce n'est pas grave : je t'attendais. Ce livret est encore léger, il est prêt à se remplir avec toi.`;
 P.push(`<section class="lv-page"><p class="lv-kick">Le mot de Georges</p><h2>${PREN()?GX("Ma chère ","Mon cher ")+esc(PREN()):"Ma chère Gardienne"},</h2><p>${intro}</p><p>${pick(["Je te lis chaque jour, tu sais. Et ce que je vois, c'est quelqu'un qui grandit, même quand elle ne s'en rend pas compte.","Ce livret, c'est ton mois raconté par moi. Lis-le doucement, comme une lettre qu'on garde.","Prends un thé, mets-toi bien, et relis ce que tu as traversé. Tu vas être surprise de tout ce que tu as fait."],seed)}</p><p class="lv-sign">Georges 🐾</p></section>`);
 // engagements
 const barres=ritCount.map(([r,lab,n])=>`<div class="lv-bar"><span>${esc(lab.replace(/^./,c=>c.toUpperCase()))}</span><div><i style="width:${Math.round(n/nbJours*100)}%"></i></div><b>${n}</b></div>`).join("");
 let eng=pleins?`Tu as vécu <b>${pleins} journée${pleins>1?"s":""} vivante${pleins>1?"s":""}</b>, avec tes 5 engagements faits${best>1?`, et jusqu'à <b>${best} jours d'affilée</b>`:""}. Bravo, Gardienne.`:`Tu n'as pas encore eu de journée avec tes 5 engagements. Ce n'est pas un échec : c'est ton point de départ.`;
 if(fort&&fort[2])eng+=` Ce que tu as le plus fait : <b>${esc(fort[1])}</b> (${fort[2]} fois). C'est ta force, garde-la.`;
 P.push(`<section class="lv-page"><p class="lv-kick">Mes engagements de Gardienne</p><h2>Ce que tu as fait pour toi et pour le vivant</h2>${barres}<p>${eng}</p>${tama.xp?`<p class="lv-small">Sur ton chemin de Gardienne : ${tama.xp} points de lumière gagnés avec moi.</p>`:""}${syncs?`<p class="lv-small">Et ${syncs} synchronicité${syncs>1?"s":""} repérée${syncs>1?"s":""}. L'univers te parle, et tu l'écoutes.</p>`:""}</section>`);
 // manifestations : toutes, celles qui se sont réalisées et celles qui sont encore en chemin
 if(voeux.length){
  pages("Ce que j'ai voulu manifester ✨",`${voeux.length} intention${voeux.length>1?"s":""} posée${voeux.length>1?"s":""}`,faits.length?`<p>Et <b>${faits.length} déjà manifestée${faits.length>1?"s":""}</b>. Tu vois ? Ça marche. Ce que tu nourris grandit.</p>`:`<p>Chaque intention posée est une graine. Voilà toutes celles que tu as semées ce mois-ci.</p>`,faits.map(v=>`<li>« ${esc(v.t)} »<small>${dl(v.k)} · manifesté ✓</small></li>`),8,"ok");
  if(ouverts.length)pages("Encore en chemin 🌱",`${ouverts.length} intention${ouverts.length>1?"s":""} qui arrive${ouverts.length>1?"nt":""}`,`<p>Elles ne sont pas en retard : elles arrivent à leur rythme, souvent par une porte que tu n'attendais pas. Garde-les précieusement.</p>`,ouverts.map(v=>`<li>« ${esc(v.t)} »<small>${dl(v.k)}</small></li>`),8);
 }
 // rêves : ce que Georges y lit, puis tous les rêves, puis les questions posées le soir
 if(reves.length){P.push(`<section class="lv-page"><p class="lv-kick">Mes rêves 🌙</p><h2>Ce que ton inconscient t'a murmuré</h2><p>Tu as noté <b>${reves.length} rêve${reves.length>1?"s":""}</b> ce mois-ci. Ton inconscient parle en images. Voilà ce que j'y lis.</p>
  ${sym.length?sym.slice(0,3).map(([nom,txt,n])=>`<div class="lv-sym"><b>${esc(nom.replace(/^./,c=>c.toUpperCase()))}</b>${n>1?` <small>revient ${n} fois</small>`:""}<p>${esc(txt)}</p></div>`).join(""):`<p>Tes rêves sont à toi, uniques, sans symbole classique. Relis-les à voix haute : le sens arrive souvent quelques jours plus tard.</p>`}</section>`);
  pages("Mes rêves 🌙","Tous mes rêves du mois","",reves.map(r=>`<li>${esc(r.t)}<small>${dl(r.k)}</small></li>`),5)}
 if(nuits.length)pages("Mes questions à Georges pour la nuit 🌙",`${nuits.length} question${nuits.length>1?"s":""} posée${nuits.length>1?"s":""} avant de dormir`,`<p>Le soir, tu m'as confié ce qui t'habitait. Voilà tes questions, et ce que la nuit t'a répondu quand tu l'as noté.</p>`,nuits.map(n=>`<li>« ${esc(n.q)} »<small>${dl(n.k)}</small>${n.rv?`<span class="lv-rep">Et cette nuit-là, tu as rêvé : ${esc(n.rv)}</span>`:""}</li>`),5);
 // intuitions
 if(msgs.length){P.push(`<section class="lv-page"><p class="lv-kick">Mes messages intuitifs</p><h2>Ta petite voix, ce mois-ci</h2><p>Tu l'as écoutée <b>${msgs.length} fois</b>.${motsI.length?` Les mots qui reviennent : <b>${motsI.map(esc).join(", ")}</b>. Ce qui revient, c'est ce qui compte. Ton âme insiste.`:""}</p>
  </section>`);pages("Mes messages intuitifs","Tous mes messages","",msgs.map(m=>`<li>${esc(m.t)}<small>${dl(m.k)}</small></li>`),6)}
 // gratitudes
 if(grats.length){P.push(`<section class="lv-page"><p class="lv-kick">Mes gratitudes 🙏</p><h2>${grats.length} merci${grats.length>1?"s":""} à la vie</h2><p>${motsG.length?`Ce qui te remplit le plus : <b>${motsG.map(esc).join(", ")}</b>. Voilà ta vraie abondance.`:"Chaque merci est une graine. Tu en as semé beaucoup."}</p></section>`);pages("Mes gratitudes 🙏","Tous mes mercis","",[...new Set(grats)].map(g=>`<li>${esc(g)}</li>`),10)}
 // défis
 P.push(`<section class="lv-page"><p class="lv-kick">Mes défis</p><h2>${durs.length?"Ce qui a été plus dur":"Ce que tu as traversé"}</h2>
  <p>${durs.length?`Il y a eu des jours lourds, je l'ai senti dans tes mots (${durs.length} fois). La peur, la fatigue, le doute : ils font partie du chemin. Tu n'as rien raté. La vie est un cycle : après l'hiver, le printemps revient toujours, et ce que tu as traversé ce mois-ci a déjà commencé à faire de toi quelqu'un de plus fort.`:`Je n'ai pas senti de grande tempête dans tes mots ce mois-ci. Profite de cette douceur : c'est le moment idéal pour oser un peu plus.`}</p>
  ${faible&&faible[2]<nbJours/2?`<p>Ce qui t'a demandé le plus d'effort : <b>${esc(faible[1])}</b> (${faible[2]} fois). Pas de pression. On va juste lui faire un peu plus de place.</p>`:""}</section>`);
 // le mois prochain
 const defis=[];
 if(faible)defis.push(`Offrir plus de place à ${faible[1]} : même 5 minutes, c'est une victoire.`);
 if(ouverts.length)defis.push(`Relire chaque matin ta manifestation « ${esc(ouverts[ouverts.length-1].t.slice(0,80))}${ouverts[ouverts.length-1].t.length>80?"…":""} », et la visualiser 1 minute, les yeux fermés.`);
 if(sym.length)defis.push(`Écouter ce que ${sym[0][0]} essaie de te dire : note chaque matin le premier mot qui te vient en pensant à ton rêve.`);
 else defis.push("Noter un rêve, même un tout petit détail, au moins trois matins par semaine.");
 if(!grats.length)defis.push("Écrire trois mercis chaque soir avant de dormir.");
 P.push(`<section class="lv-page"><p class="lv-kick">Pour le mois de ${esc(MSUIV)}</p><h2>Tes ${defis.length} petits défis</h2><ol class="lv-def">${defis.map(d=>`<li>${d}</li>`).join("")}</ol></section>`);
 // le passage
 P.push(`<section class="lv-page lv-cover"><div class="lv-star">✦</div><p class="lv-kick">Mois accompli</p><h2>Tu es prête pour ${esc(MSUIV)}.</h2><p>${pick(["Ce mois-ci se referme comme un livre. Tout ce que tu as semé continue de pousser sous la terre, même quand tu ne le vois pas. Fais-toi confiance.","Un cycle se ferme, un autre s'ouvre. Laisse derrière toi ce qui pèse, garde ce qui brille. Le mois prochain t'attend, et moi aussi.","Tu as fait de ton mieux, et ton mieux suffit. Respire. Remercie. Et avance, avec moi, vers ce qui t'attend."],seed+3)}</p><p class="lv-sign">Je t'aime${PREN()?", "+esc(PREN()):", Gardienne"}. Georges 🐾</p></section>`);
 return accord(P.join(""));
}


// Le PDF : chaque page du livret est photographiée telle qu'on la voit à l'écran, puis assemblée en PDF
const loadJS=src=>new Promise((ok,ko)=>{if(document.querySelector('script[src="'+src+'"]'))return ok();const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)});
async function makePDF(ym){
 const btn=document.getElementById("lvP");const old=btn.textContent;btn.disabled=true;btn.textContent="✦ Je prépare…";
 try{
  await loadJS("/lib/html2canvas.min.js");
  await loadJS("/lib/jspdf.umd.min.js");
  try{await document.fonts.ready}catch(_){}
  const src=[...document.querySelectorAll("#livret .lv-page")];
  const stage=document.createElement("div");stage.id="lvCap";document.getElementById("livretO").appendChild(stage);
  const {jsPDF}=window.jspdf;let pdf=null;
  for(let i=0;i<src.length;i++){
   const pg=src[i].cloneNode(true);pg.classList.add("lv-capp");stage.innerHTML="";stage.appendChild(pg);
   const cv=await html2canvas(pg,{scale:2.5,backgroundColor:"#0d0816",useCORS:true,logging:false});
   const w=148,hmm=Math.max(210,w*cv.height/cv.width);
   if(!pdf)pdf=new jsPDF({unit:"mm",format:[w,hmm],orientation:"portrait"});else pdf.addPage([w,hmm],"portrait");
   pdf.setFillColor(13,8,22);pdf.rect(0,0,w,hmm,"F");
   const ih=w*cv.height/cv.width;pdf.addImage(cv.toDataURL("image/jpeg",.92),"JPEG",0,(hmm-ih)/2,w,ih);
   btn.textContent="✦ "+(i+1)+" / "+src.length;}
  stage.remove();
  const [y,m]=ym.split("-");const name="Mon livret de "+MOIS[+m-1]+" "+y+".pdf";
  const blob=pdf.output("blob");const file=new File([blob],name,{type:"application/pdf"});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:name})}catch(_){}}
  else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
  const cl=document.getElementById("lvClose");if(cl){cl.hidden=false;cl.scrollIntoView({behavior:"smooth",block:"center"})}
 }catch(e){alert("Je n'arrive pas à préparer le PDF pour l'instant. Vérifie ta connexion et réessaie.")}
 btn.disabled=false;btn.textContent=old;
}
function openLivret(ym){
 let o=document.getElementById("livretO");
 if(!o){o=document.createElement("div");o.id="livretO";document.body.appendChild(o)}
 const now=new Date(),cur=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
 ym=ym||cur;
 const vh=L("vivant",{})||{};const months=[...new Set(Object.keys(vh).map(k=>k.slice(0,7)))].filter(Boolean).sort().reverse();if(!months.includes(cur))months.unshift(cur);
 o.innerHTML=`<div class="lv-bar-top"><button type="button" id="lvX">‹ Retour</button><select id="lvM">${months.map(m=>{const [y,mm]=m.split("-");return `<option value="${m}"${m===ym?" selected":""}>${MOIS[+mm-1]} ${y}</option>`}).join("")}</select><button type="button" id="lvP" class="lv-pdf">✦ PDF</button></div><div class="lv-steps"><button type="button" id="lvS1" class="lv-gold">① Télécharger mon mois</button><button type="button" id="lvS2" class="lv-ghost">② Vider mon journal</button><span>Ton journal repart à zéro pour le mois suivant. Ton chemin de Gardien et Georges, eux, restent.</span></div><div class="lv-close" id="lvClose" hidden><p>Ton mois est téléchargé ✨ Tu l'as bien gardé ? Alors tu peux vider ton journal.</p><div><button type="button" class="lv-gold" id="lvDo">② Vider mon journal</button><button type="button" class="lv-ghost" id="lvLater">Plus tard</button></div></div><div id="livret">${build(ym)}</div><p class="lv-help">Touche « ✦ PDF » : ton livret se prépare page par page, puis tu choisis où le garder (Fichiers, Livres, mail…).</p>`;
 o.hidden=false;document.documentElement.classList.add("lv-open");window.scrollTo(0,0);
 document.getElementById("lvX").onclick=()=>{o.hidden=true;document.documentElement.classList.remove("lv-open")};
 document.getElementById("lvM").onchange=e=>openLivret(e.target.value);
 document.getElementById("lvP").onclick=()=>makePDF(ym);
 document.getElementById("lvLater").onclick=()=>{document.getElementById("lvClose").hidden=true};
 document.getElementById("lvS1").onclick=()=>makePDF(ym);
 document.getElementById("lvS2").onclick=()=>document.getElementById("lvDo").click();
 document.getElementById("lvDo").onclick=()=>{const [y,mm]=ym.split("-");if(!confirm("Je vide mon journal de "+MOIS[+mm-1]+" ?\n\nAs-tu bien téléchargé ton mois avant ?\n\nMes engagements, manifestations, rêves, messages et gratitudes de ce mois vont s'effacer de l'app. Mon livret PDF, lui, est gardé là où je l'ai enregistré."))return;
  try{const vh=L("vivant",{})||{};Object.keys(vh).forEach(k=>{if(k.startsWith(ym))delete vh[k]});localStorage.setItem("vivant",JSON.stringify(vh))}catch(e){}
  alert("Ton journal est vidé ✨ Un nouveau cycle commence.");location.reload()};
}
window.openLivret=openLivret;

const css=document.createElement("style");css.textContent=`
.lv-rep{display:block;margin-top:6px;font-style:italic;opacity:.85;font-size:.92em}
.lv-steps{display:flex;flex-direction:column;gap:10px;margin:12px auto;max-width:440px;padding:0 14px;text-align:center}.lv-steps button{width:100%;padding:14px;font-size:16px}.lv-steps span{font-size:13px;opacity:.8}
@font-face{font-family:"GC";src:url("/fonts/grandcentral.woff") format("woff");font-display:swap}
#livretO{--nuit:#0d0816;--card:#1a1028;--line:#3b2a55;--ink:#f7eee0;--muted:#c3b4d3;--gold:#e9bf74;--gold2:#f6dfae;--fire:#f08a3c;--t:"GC",Georgia,serif;--b:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;
 position:fixed;inset:0;z-index:9999;overflow:auto;-webkit-overflow-scrolling:touch;color:var(--ink);font:16px/1.6 var(--b);
 background:radial-gradient(800px 520px at 75% -8%,#5a3318 0%,transparent 62%),radial-gradient(700px 600px at -10% 40%,#2c1850 0%,transparent 60%),radial-gradient(600px 500px at 110% 90%,#3a1d10 0%,transparent 60%),#0d0816}
#livretO[hidden]{display:none}
html.lv-open body{overflow:hidden}
.lv-bar-top{position:sticky;top:0;z-index:3;display:flex;gap:8px;align-items:center;padding:max(12px,env(safe-area-inset-top)) 14px 12px;background:linear-gradient(#0d0816f2,#0d0816cc);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid #e9bf7426}
.lv-bar-top button,.lv-bar-top select{white-space:nowrap;font:600 14px var(--b);border-radius:999px;border:1px solid var(--gold);background:none;color:var(--gold);padding:9px 14px;-webkit-appearance:none;appearance:none}
.lv-bar-top select{padding-right:15px}
.lv-bar-top .lv-pdf{margin-left:auto;border:0;background:linear-gradient(135deg,#f3cf86,#d99a45);color:#2a1606;box-shadow:0 8px 28px -10px #e9a64a}
#livret{max-width:600px;margin:0 auto;padding:10px 18px 10px;display:flex;flex-direction:column}
.lv-page{position:relative;background:linear-gradient(165deg,#241640f2,#140c22f2);border:1px solid var(--line);border-radius:26px;padding:30px 24px 26px;box-shadow:0 30px 60px -30px #000}
.lv-page::before{content:"";position:absolute;inset:8px;border:1px solid #e9bf741f;border-radius:20px;pointer-events:none}
.lv-page+.lv-page{margin-top:58px}
.lv-page+.lv-page::after{content:"✦";position:absolute;top:-46px;left:50%;transform:translateX(-50%);color:var(--gold2);font-size:16px;text-shadow:0 0 14px #f3cf86;background:radial-gradient(#0d0816 55%,transparent 70%);padding:6px}
.lv-page h1,.lv-page h2{font-family:var(--t);font-weight:300;margin:0 0 16px;line-height:1.12;letter-spacing:.02em;color:var(--gold2);text-align:center}
.lv-page h1{font-size:clamp(36px,10vw,50px)}.lv-page h2{font-size:clamp(25px,7vw,31px)}
.lv-page p{margin:0 0 14px;color:#eadcc5}
.lv-page p b{color:var(--gold2);font-weight:600}
.lv-kick{font:600 11.5px var(--b)!important;letter-spacing:.24em;text-transform:uppercase;color:var(--gold)!important;text-align:center;margin:0 0 12px!important;display:flex;align-items:center;justify-content:center;gap:10px}
.lv-kick::before,.lv-kick::after{content:"";height:1px;width:30px;background:var(--gold);opacity:.6}
.lv-cover{text-align:center;padding:56px 24px 48px;background:radial-gradient(420px 300px at 50% 0%,#5a331866,transparent 70%),linear-gradient(165deg,#241640,#120a1f)}
.lv-cover p{text-align:center}
.lv-star{font-size:58px;color:var(--gold2);text-shadow:0 0 26px #f3cf86,0 0 60px #f08a3c88;line-height:1;margin-bottom:18px}
.lv-sub{font-family:Georgia,serif;font-style:italic;color:var(--muted)!important;max-width:30ch;margin:0 auto 18px!important}
.lv-paw{font-size:26px;opacity:.9}
.lv-sign{text-align:right;color:var(--gold)!important;font-family:var(--t);font-size:21px;margin-top:6px!important}
.lv-cover .lv-sign{text-align:center}
.lv-small{font-size:14px;color:var(--muted)!important;text-align:center}
.lv-bar{display:grid;grid-template-columns:1fr 92px 30px;gap:10px;align-items:center;font:14.5px var(--b);margin:0 0 12px;color:var(--ink)}
.lv-bar div{height:7px;border-radius:9px;background:#ffffff1c;overflow:hidden}.lv-bar i{display:block;height:100%;background:linear-gradient(90deg,#f3cf86,#f08a3c);border-radius:9px}
.lv-bar b{text-align:right;color:var(--gold2);font-family:var(--t);font-size:20px;font-weight:300}
.lv-list{list-style:none;padding:0;margin:14px 0 0;display:flex;flex-direction:column;gap:12px}
.lv-list li{font-family:Georgia,serif;font-style:italic;font-size:15.5px;color:#eadcc5;background:#f6dfae0d;border-left:2px solid var(--gold);border-radius:0 12px 12px 0;padding:10px 14px}
.lv-list.ok li{border-left-color:#8fe3b0;background:#8fe3b012}
.lv-list small{display:block;font:600 11.5px var(--b);font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:var(--gold);margin-top:6px}
.lv-sym{background:linear-gradient(135deg,#f6dfae14,#f6dfae05);border:1px solid #e9bf7433;border-radius:16px;padding:14px 16px;margin:0 0 12px}
.lv-sym b{font-family:var(--t);font-weight:300;font-size:21px;color:var(--gold2)}.lv-sym small{font:600 11px var(--b);letter-spacing:.12em;text-transform:uppercase;color:var(--gold);margin-left:6px}
.lv-sym p{margin:6px 0 0!important;font-size:15px}
.lv-def{list-style:none;counter-reset:d;padding:0;margin:0;display:flex;flex-direction:column;gap:12px}
.lv-def li{counter-increment:d;display:grid;grid-template-columns:40px 1fr;gap:12px;align-items:start;background:#f6dfae0a;border:1px solid #e9bf7433;border-radius:16px;padding:14px 16px;color:#eadcc5}
.lv-def li::before{content:counter(d);display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#f3cf86,#d99a45);color:#2a1606;font:600 16px var(--b);box-shadow:0 6px 18px -6px #e9a64a}
.lv-help{max-width:600px;margin:0 auto;padding:26px 22px 50px;font:13px var(--b);color:var(--muted);text-align:center}
.lv-entry{display:flex;flex-direction:column;gap:3px;width:100%;margin:0 0 14px;padding:18px 20px;border-radius:22px;border:1px solid #e9bf7466;background:radial-gradient(300px 140px at 90% 0%,#5a331899,transparent 70%),linear-gradient(135deg,#241640,#120a1f);color:#f6dfae;font:400 22px "GC",Georgia,serif;text-align:left;cursor:pointer;box-shadow:0 14px 30px -16px #000}
.lv-entry small{font:14px -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;color:#c3b4d3}

.lv-mot{display:grid!important;grid-template-columns:64px 1fr;gap:14px;align-items:center;padding:16px 18px!important}
.lv-mot-k{font:700 11px system-ui,-apple-system,sans-serif;letter-spacing:.14em;text-transform:uppercase;opacity:.7;margin-bottom:4px}
.lv-mot-t{margin:0;font-size:16.5px;line-height:1.45;font-weight:600}
#lvCap{position:fixed;left:-10000px;top:0;width:420px;background:#0d0816}
.lv-capp{width:420px;min-height:596px;margin:0!important;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;border-radius:0!important;border:0!important;box-shadow:none!important;
 background:radial-gradient(340px 260px at 80% -5%,#5a3318 0%,transparent 62%),radial-gradient(320px 320px at -10% 45%,#2c1850 0%,transparent 60%),radial-gradient(300px 260px at 110% 95%,#3a1d10 0%,transparent 60%),#0d0816!important;padding:44px 34px!important}
.lv-capp::before{inset:16px!important;border-color:#e9bf7455!important;border-radius:18px!important}
.lv-capp::after{display:none!important;content:none!important}
.lv-info{max-width:600px;margin:14px max(18px,calc((100% - 600px)/2)) 0;padding:14px 18px;border-radius:18px;border:1px solid #e9bf7455;background:#f6dfae0d;display:flex;flex-direction:column;gap:6px;font:14px/1.5 var(--b);color:var(--muted)}
.lv-info b{color:var(--gold2);font-family:var(--t);font-weight:300;font-size:19px;letter-spacing:.03em}
.lv-close{max-width:600px;margin:14px max(18px,calc((100% - 600px)/2)) 0;padding:18px;border-radius:20px;border:1px solid var(--gold);background:linear-gradient(135deg,#2a1745,#1a0f2e);text-align:center}
.lv-close[hidden]{display:none}
.lv-close p{margin:0 0 12px;color:var(--gold2);font-family:var(--t);font-size:20px}
.lv-close div{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.lv-gold{font:600 15px var(--b);padding:12px 20px;border-radius:999px;border:0;background:linear-gradient(135deg,#f3cf86,#d99a45);color:#2a1606;box-shadow:0 8px 28px -10px #e9a64a}
.lv-ghost{font:600 15px var(--b);padding:12px 20px;border-radius:999px;border:1px solid var(--gold);background:none;color:var(--gold)}
.lv-grp{display:flex;flex-direction:column;gap:12px;margin:22px 0 0}
.lv-st{margin:0!important;font-size:13px!important;letter-spacing:.14em!important}
.lvc>h2{cursor:pointer;position:relative;padding-right:34px!important}
.lvc>h2::after{content:"";position:absolute;right:18px;top:50%;width:9px;height:9px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-70%) rotate(45deg);opacity:.5;transition:transform .2s}
.lvc.open>h2::after{transform:translateY(-30%) rotate(-135deg)}
.lvc:not(.open)>*:not(h2){display:none!important}
@media print{
 @page{size:A5;margin:0}
 html.lv-open body>*:not(#livretO){display:none!important}
 html.lv-open body{margin:0!important;padding:0!important;min-height:0!important;height:auto!important}
 html.lv-open,html.lv-open body,#livretO{background:#0d0816!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}
 #livretO{position:static;overflow:visible}
 .lv-bar-top,.lv-help,.lv-info,.lv-close{display:none!important}
 #livret{max-width:none;padding:0;font-size:16px}
 .lv-page{box-sizing:border-box;width:148mm;height:209.5mm;overflow:hidden;margin:0!important;border:0;border-radius:0;box-shadow:none;
  padding:20mm 15mm;display:flex;flex-direction:column;justify-content:center;break-after:page;page-break-after:always;
  background:radial-gradient(120mm 90mm at 80% -5%,#5a3318 0%,transparent 62%),radial-gradient(110mm 110mm at -10% 45%,#2c1850 0%,transparent 60%),radial-gradient(100mm 90mm at 110% 95%,#3a1d10 0%,transparent 60%),#0d0816!important}
 .lv-page::before{inset:7mm;border:1px solid #e9bf7455;border-radius:7mm}
 .lv-page::after,.lv-page+.lv-page::after{content:none!important;display:none!important}
 .lv-page:last-child{break-after:auto;page-break-after:auto}
 .lv-page h1{font-size:46px}.lv-page h2{font-size:30px;margin-bottom:18px}
 .lv-page p{font-size:15.5px;line-height:1.65}
 .lv-list{gap:10px}.lv-list li{font-size:15px;padding:9px 14px}
 .lv-sym{padding:12px 14px}.lv-sym p{font-size:14.5px}
 .lv-bar{font-size:14.5px;margin-bottom:12px}
 .lv-def li{font-size:15px}
 .lv-star{font-size:64px}
}}`;
document.head.appendChild(css);


// Version test : Georges et « Aujourd'hui » réunis sur une seule page aérée, avec des blocs qui se déroulent
function oneP(){const G=document.getElementById("pane-g"),J=document.getElementById("pane-j");if(!G||!J||J.dataset.one)return;J.dataset.one="1";
 const byH=id=>{const x=document.getElementById(id);return x?x.closest("section"):null};
 const lab=t=>{const d=document.createElement("div");d.className="stitle lv-st";d.textContent=t;return d};
 const fold=(sec,open)=>{if(!sec)return null;sec.classList.add("lvc");if(open)sec.classList.add("open");const h2=sec.querySelector("h2");if(h2){h2.setAttribute("role","button");h2.tabIndex=0;h2.addEventListener("click",()=>sec.classList.toggle("open"))}return sec};
 const hero=J.querySelector("section.hero");
 // le mot de Georges en haut de la page, au lieu de l'écran qui s'ouvre avant
 try{const gm=document.getElementById("gmsg");if(gm&&typeof gMode!=="undefined"&&gMode==="jour")gm.hidden=true;
  const mot=document.createElement("section");mot.className="card lv-mot";
  mot.innerHTML='<div class="lv-mot-p gport sm"></div><div><div class="lv-mot-k">Le mot de Georges'+(PREN()?" pour "+esc(PREN()):"")+'</div><p class="lv-mot-t"></p></div>';
  mot.querySelector(".lv-mot-t").textContent=(typeof gToday!=="undefined"?gToday:"");
  try{mot.querySelector(".gport").innerHTML=U(xmas(GEORGES_SVG))}catch(_){try{mot.querySelector(".gport").innerHTML=U(GEORGES_SVG)}catch(__){}}
  J.insertBefore(mot,J.firstChild);
  window.showGeorges=function(){};}catch(_){}
 // 1. Nourrir Georges
 const g=document.createElement("div");g.className="lv-grp";g.appendChild(lab("🐾 Nourrir Georges"));
 [G.querySelector(".tamatop"),G.querySelector("section.stage"),G.querySelector(".gauges"),G.querySelector(".acts")].forEach(x=>{if(x)g.appendChild(x)});
 // 2. Me nourrir, moi
 const m=document.createElement("div");m.className="lv-grp";m.appendChild(lab("🌙 Me nourrir, moi"));
 ["voeuT","msgT","rvT","gratT","syT"].forEach(id=>{const s=fold(byH(id),false);if(s)m.appendChild(s)});
 // 3. Mes engagements dans la nature
 const e=document.createElement("div");e.className="lv-grp";e.appendChild(lab("🌿 Mes engagements du jour"));const rs=byH("ritT");if(rs)e.appendChild(rs);
 // 4. Mon chemin de Gardien
 const c=document.createElement("div");c.className="lv-grp";c.appendChild(lab("🧭 Mon chemin de Gardien"));
 ["xpT","rT","tT"].forEach(id=>{const s=fold(byH(id),false);if(s)c.appendChild(s)});
 // Aujourd'hui : le mot de Georges, le mantra, la promo s'il y en a une, puis mes engagements
 const ls=document.getElementById("launchSlot"),lu=document.getElementById("luneSlot"),anchor=hero||J.firstChild;
 let cur=anchor;[ls,lu,e,c].forEach(x=>{if(x){cur.after(x);cur=x}});
 // Georges : nourrir Georges, me nourrir moi, de quoi j'ai besoin, mon chemin
 const gs=document.createElement("div");gs.className="lv-gsec";
 const bes=document.createElement("div");bes.className="lv-grp";bes.appendChild(lab("💛 De quoi j'ai besoin ?"));
 const gd=G.querySelector("section.gday");if(gd)bes.appendChild(gd);
 [g,bes,m].forEach(x=>gs.appendChild(x));
 G.querySelectorAll(":scope>.stitle").forEach(s=>{if(!s.classList.contains("lv-st"))s.remove()});
 G.appendChild(gs);
 g.querySelector(".lv-st").style.marginTop="0";
}
// Version test : le bouton n'apparaît que pour Stéphanie (son e-mail d'accès), ou avec ?livret=1
function isTest(){try{if(/[?&]livret=1/.test(location.search))localStorage.setItem("livret_test","1");
 if(localStorage.getItem("livret_test")==="1")return true;
 const p=(localStorage.getItem("pass_georges")||"")+"|"+(localStorage.getItem("pass_vivant")||"");return /lilithgeorges@gmail\.com/i.test(p)}catch(e){return false}}
function addEntry(){const pane=document.getElementById("pane-n");if(!pane||document.getElementById("lvEntry"))return;
 const b=document.createElement("button");b.type="button";b.id="lvEntry";b.className="lv-entry";b.innerHTML="📖 Télécharger mon mois et vider mon journal <small>Georges t'écrit ton livret du mois en PDF, puis ton journal repart à zéro</small>";
 b.onclick=()=>openLivret();pane.insertBefore(b,pane.firstChild)}
// Activer / désactiver la version test : toucher 5 fois de suite le titre « Georges » en haut
(function(){let n=0,t=0;const hook=()=>{const h1=document.querySelector(".apphead h1");if(!h1)return;h1.addEventListener("click",()=>{const now=Date.now();n=now-t<1500?n+1:1;t=now;
 if(n>=5){n=0;let on=false;try{on=localStorage.getItem("livret_test")==="1";if(on)localStorage.removeItem("livret_test");else localStorage.setItem("livret_test","1")}catch(e){}
  alert(on?"Version test désactivée.":"Version test activée ✨");location.reload()}})};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",hook);else hook()})();

// Le prénom : Georges le demande une seule fois, puis le dit de temps en temps (version test)
function askName(){if(document.getElementById("nmO"))return;let p={};try{p=JSON.parse(localStorage.getItem("profil")||"{}")||{}}catch(e){}
 const o=document.createElement("div");o.id="nmO";o.innerHTML=`<div class="nm-box"><div class="gport"></div><p class="nm-k">Le mot de Georges</p>
 <h2>Coucou, moi c'est Georges 🐾</h2><p>Et toi, comment tu t'appelles ? Comme ça, je pourrai te parler vraiment à toi.</p>
 <input id="nmIn" type="text" maxlength="30" autocomplete="given-name" placeholder="Ton prénom" value="${esc(p.prenom||"")}">
 <div class="nm-g"><button type="button" data-g="f" class="${p.genre!=="m"?"on":""}">Je suis une Gardienne</button><button type="button" data-g="m" class="${p.genre==="m"?"on":""}">Je suis un Gardien</button></div>
 <button type="button" class="nm-ok">C'est moi ✨</button><button type="button" class="nm-later">Plus tard</button>
 <p class="nm-small">Ton prénom reste dans ton téléphone, rien que pour Georges.</p></div>`;
 document.body.appendChild(o);try{o.querySelector(".gport").innerHTML=U(xmas(GEORGES_SVG))}catch(_){try{o.querySelector(".gport").innerHTML=U(GEORGES_SVG)}catch(__){}}
 let g=p.genre==="m"?"m":"f";o.querySelectorAll(".nm-g button").forEach(b=>b.onclick=()=>{g=b.dataset.g;o.querySelectorAll(".nm-g button").forEach(x=>x.classList.toggle("on",x===b))});
 o.querySelector(".nm-later").onclick=()=>{try{localStorage.setItem("prenom_vu","1")}catch(e){}o.remove()};
 o.querySelector(".nm-ok").onclick=()=>{const n=o.querySelector("#nmIn").value.trim();if(!n){o.querySelector("#nmIn").focus();return}
  try{const q=JSON.parse(localStorage.getItem("profil")||"{}")||{};q.prenom=n;q.genre=g;q.sex=g;localStorage.setItem("profil",JSON.stringify(q));localStorage.setItem("prenom_vu","1")}catch(e){}
  location.reload()}}
function nameLink(){const pane=document.getElementById("pane-n");if(!pane||document.getElementById("nmEdit"))return;const b=document.createElement("button");b.type="button";b.id="nmEdit";b.className="nm-edit";
 b.textContent=PREN()?"✏️ "+PREN()+" · "+GX("Gardienne","Gardien")+" (changer)":"✏️ Dire mon prénom à Georges";b.onclick=askName;const e=document.getElementById("lvEntry");if(e)e.after(b);else pane.insertBefore(b,pane.firstChild)}
(function(){const css=`#nmO{position:fixed;inset:0;z-index:9999;background:rgba(8,4,20,.82);display:flex;align-items:center;justify-content:center;padding:20px}
#nmO .nm-box{max-width:360px;width:100%;text-align:center;color:#f6ecd6;background:radial-gradient(ellipse at top,#3a2363,#150b2a 70%);border:1px solid #c9a24a;outline:1px solid rgba(201,162,74,.35);outline-offset:4px;border-radius:18px;padding:22px 20px}
#nmO .gport{width:90px;height:90px;margin:6px auto 0}#nmO .gport svg{width:100%;height:100%;overflow:visible}
#nmO .nm-k{color:#d9b65c;letter-spacing:.12em;text-transform:uppercase;font-size:12px;margin:10px 0 2px}
#nmO h2{font-family:GC,Georgia,serif;font-weight:400;font-size:24px;margin:4px 0 8px;color:#f3d991}
#nmO p{font-size:15px;line-height:1.45;margin:0 0 12px}
#nmO input{width:100%;box-sizing:border-box;font-size:18px;padding:12px;border-radius:12px;border:1px solid #c9a24a;background:rgba(255,255,255,.06);color:#fff;text-align:center}
#nmO .nm-g{display:flex;gap:8px;margin:12px 0}#nmO .nm-g button{flex:1;padding:10px 6px;border-radius:12px;border:1px solid rgba(201,162,74,.5);background:transparent;color:#f6ecd6;font-size:14px}
#nmO .nm-g button.on{background:rgba(217,182,92,.22);border-color:#f3d991;color:#fff}
#nmO .nm-ok{width:100%;padding:13px;border:0;border-radius:999px;font-size:16px;font-weight:600;color:#2a1a05;background:linear-gradient(135deg,#f6e0a0,#c9a24a 60%,#a87f2a)}
#nmO .nm-later{background:none;border:0;color:#cbb98f;margin-top:8px;font-size:14px;text-decoration:underline}
#nmO .nm-small{font-size:12px;opacity:.7;margin:10px 0 0}
.nm-edit{display:block;margin:18px auto 8px;background:none;border:1px solid rgba(201,162,74,.5);border-radius:999px;padding:8px 16px;color:inherit;font-size:14px}`;const st=document.createElement("style");st.textContent=css;document.head.appendChild(st)})();
if(isTest()){const go=()=>{addEntry();try{oneP()}catch(e){};try{nameLink();if(!PREN()&&localStorage.getItem("prenom_vu")!=="1")setTimeout(askName,600)}catch(e){}};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()}
})();
