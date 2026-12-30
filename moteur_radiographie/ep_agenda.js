const EP={lab:'Radiographie · Ép. 03',chip:'ÉPISODE 03 · L’AGENDA · EXEMPLE FICTIF',
diag:[5,'&nbsp;h','par semaine en allers-retours'],
end:'On passe ton agenda<br>à la <em>radio</em> ?',
titles:[[0,8,'RADIOGRAPHIE · ÉPISODE 03','Ce que je vois quand j’ouvre<br>l’agenda d’une <em>cliente</em>.'],[8,12,'AU PREMIER REGARD','Une semaine bien remplie.<br>Rien de <em>grave</em>.'],[12,28,'LA RADIO','Passons-le<br>aux <em>rayons X</em>.'],[28,40,'',''],[40,56,'LA RÉPARATION','Puis on <em>colmate</em>,<br>fuite par fuite.'],[56,64,'ET TOI ?','Ton agenda fuit aussi.<br>Je sais où <em>regarder</em>.']],
leaks:[[200,250,'RDV confirmés à la main','Rappels automatiques'],[520,390,'0 pause entre 2 appels','15 min de tampon'],[360,620,'Aucun créneau pour vendre','Créneau prospection fixe'],[680,560,'Admin éparpillée','Admin groupée le vendredi'],[520,860,'RDV manqué, pas de relance','Lien pour reprogrammer']],
board(x){const X=x=='xr';const D=['Lun','Mar','Mer','Jeu','Ven'];
 const B=[[0,1,2,'Appel'],[0,4,1,'Admin'],[1,2,1,'RDV'],[1,3,1,'RDV'],[1,5,2,'Appel'],[2,1,1,'Admin'],[2,4,3,'Projet'],[3,0,2,'Admin'],[3,3,1,'RDV'],[3,6,1,'Admin'],[4,2,2,'Appel'],[4,5,1,'Admin']];
 let h=`<div style="position:absolute;left:40px;top:34px;right:40px;display:flex;justify-content:space-between"><span class="ct">Agenda · cliente type</span><span class="ct" style="color:#ee07a5">${X?'RADIO':'SEMAINE 02'}</span></div>`;
 D.forEach((d,i)=>{h+=`<div class="ct" style="position:absolute;left:${60+i*158}px;top:100px">${d}</div>`;});
 for(let r=0;r<8;r++)h+=`<div style="position:absolute;left:40px;right:40px;top:${150+r*112}px;height:1px;background:${X?'rgba(216,199,158,.25)':'#ece3cf'}"></div>`;
 B.forEach(([c,r,l,n])=>{const col=n=='Admin'?'#b8995a':n=='RDV'?'#7b9a80':n=='Appel'?'#ee07a5':'#1a1714';
  h+=`<div style="position:absolute;left:${48+c*158}px;top:${156+r*112}px;width:146px;height:${l*112-12}px;border-radius:12px;padding:12px 14px;font-family:Jost;font-weight:500;font-size:22px;${X?`border:2px solid ${col};color:#f5f1e6`:`background:${col}22;border-left:6px solid ${col};color:#1f1a16`}">${n}</div>`;});
 return h;}};
