const EP={lab:'Radiographie · Ép. 02',chip:'ÉPISODE 02 · INSTAGRAM · EXEMPLE FICTIF',
diag:[8,'&nbsp;DM','perdus ce mois-ci, sans réponse'],
end:'On passe ton Instagram<br>à la <em>radio</em> ?',
titles:[[0,8,'RADIOGRAPHIE · ÉPISODE 02','Ce que je vois quand j’ouvre<br>l’Instagram d’une <em>cliente</em>.'],[8,12,'AU PREMIER REGARD','De jolis posts,<br>un joli <em>feed</em>.'],[12,28,'LA RADIO','Passons-le<br>aux <em>rayons X</em>.'],[28,40,'',''],[40,56,'LA RÉPARATION','Puis on <em>colmate</em>,<br>fuite par fuite.'],[56,64,'ET TOI ?','Ton compte fuit aussi.<br>Je sais où <em>regarder</em>.']],
leaks:[[470,262,'Bio : on ne sait pas quoi','Qui · quoi · comment réserver'],[120,368,'Lien en bio mort','Lien vers la prise de RDV'],[700,330,'DM sans réponse · 5 j','Réponses rapides'],[300,640,'Aucun fil conducteur','3 piliers de contenu'],[700,860,'Aucun appel à l’action','1 action par post']],
board(x){const X=x=='xr';const C=['#d8c79e','#7b9a80','#ee07a5','#1a1714','#f5d0e6','#b8995a','#e3d5b0','#6c8a71','#efe4c4'];
 let h=`<div style="position:absolute;left:40px;top:34px;right:40px;display:flex;justify-content:space-between"><span class="ct">@cliente.type</span><span class="ct" style="color:#ee07a5">${X?'RADIO':'● PROFIL'}</span></div>`;
 h+=`<div style="position:absolute;left:40px;top:100px;width:150px;height:150px;border-radius:50%;${X?'border:2px solid rgba(216,199,158,.6)':'background:linear-gradient(135deg,#ee07a5,#d8c79e)'}"></div>`;
 h+=`<div style="position:absolute;left:230px;top:120px;display:flex;gap:56px">${[['312','posts'],['1 480','abonnés'],['210','suivis']].map(a=>`<div style="text-align:center"><div style="font-family:IS;font-size:48px;color:${X?'#f5f1e6':'#1f1a16'}">${a[0]}</div><div class="ct">${a[1]}</div></div>`).join('')}</div>`;
 h+=`<div style="position:absolute;left:40px;top:270px;width:560px"><div class="ln" style="width:90%"></div><div class="ln" style="width:70%"></div></div>`;
 h+=`<div style="position:absolute;left:40px;top:340px;display:flex;gap:16px"><span class="pill" style="${X?'border-color:#ee07a5;color:#ff7fcf':''}">🔗 lien en bio</span><span class="pill">Message</span></div>`;
 C.forEach((c,i)=>{const cx=40+(i%3)*262,cy=430+Math.floor(i/3)*215;h+=`<div style="position:absolute;left:${cx}px;top:${cy}px;width:250px;height:205px;border-radius:12px;${X?'border:2px solid rgba(216,199,158,.45)':`background:linear-gradient(160deg,${c},${c}cc);opacity:.9`}"></div>`;});
 return h;}};
