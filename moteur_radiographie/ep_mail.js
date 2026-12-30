const EP={lab:'Radiographie · Ép. 01',chip:'ÉPISODE 01 · LA BOÎTE MAIL · EXEMPLE FICTIF',
diag:[4,'&nbsp;h','par semaine à trier ses mails'],
end:'On passe ta boîte mail<br>à la <em>radio</em> ?',
titles:[[0,8,'RADIOGRAPHIE · ÉPISODE 01','Ce que je vois quand j’ouvre<br>la boîte mail d’une <em>cliente</em>.'],[8,12,'AU PREMIER REGARD','Quelques mails en retard.<br>Rien de <em>grave</em>.'],[12,28,'LA RADIO','Passons-la<br>aux <em>rayons X</em>.'],[28,40,'',''],[40,56,'LA RÉPARATION','Puis on <em>colmate</em>,<br>fuite par fuite.'],[56,64,'ET TOI ?','Ta boîte mail fuit aussi.<br>Je sais où <em>regarder</em>.']],
leaks:[[640,190,'Devis sans réponse · 9 j','Réponse type en 2 clics'],[640,340,'Même question × 12','FAQ + réponse auto'],[640,490,'Factures dans les promos','Étiquette auto « Compta »'],[640,640,'64 newsletters non lues','Désabonnement en lot'],[420,880,'Pro sur l’adresse perso','Une seule adresse pro']],
board(x){const X=x=='xr';const rows=[['M','Demande de devis','il y a 9 j'],['S','Question sur les tarifs','hier'],['Q','Votre facture n° 2026-118','promo ?'],['N','Newsletter · 12 astuces','64 non lues'],['L','Re : rendez-vous jeudi','08:14']];
 let h=`<div style="position:absolute;left:40px;top:34px;right:40px;display:flex;justify-content:space-between"><span class="ct">Boîte mail · cliente type</span><span class="ct" style="color:#ee07a5">${X?'RADIO':'247 NON LUS'}</span></div>`;
 rows.forEach((r,i)=>{const y=110+i*150;h+=`<div class="cd" style="left:40px;top:${y}px;width:780px;height:130px;display:flex;align-items:center;gap:22px">
  <div style="width:64px;height:64px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-family:IS;font-size:34px;${X?'border:2px solid rgba(216,199,158,.6);color:#d8c79e':'background:#f5f1e6;color:#9a8350'}">${r[0]}</div>
  <div style="flex:1"><div style="font-family:Jost;font-weight:500;font-size:28px;color:${X?'#f5f1e6':'#1f1a16'}">${r[1]}</div><div class="ln" style="width:80%;margin-top:12px"></div></div>
  <div class="ct" style="flex:none">${r[2]}</div></div>`;});
 h+=`<div class="cd" style="left:40px;top:860px;width:780px;height:200px"><div class="ct">Adresses</div><span class="pill">contact@…</span><span class="pill" style="${X?'border-color:#ee07a5;color:#ff7fcf':''}">prenom.perso@…</span><span class="pill">facturation@…</span></div>`;
 return h;}};
