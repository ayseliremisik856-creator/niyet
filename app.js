const $=id=>document.getElementById(id)
const examples=[
 ['İlgi alanlarını seç','Kullanıcı birden fazla ilgi alanı seçmek istiyor.','multi','Onay kutuları','İlgi alanların'],
 ['Teslimat yöntemini belirle','Üç teslimat yönteminden birini seçmek istiyorum.','single','Radyo düğmeleri','Teslimat tercihi'],
 ['Şehir bul','81 il arasından birini arayarak bulmak istiyorum.','search','Aramalı liste','Şehir seç'],
 ['Bildirimleri yönet','Bildirimleri açıp kapatmak istiyorum.','toggle','Açma kapama anahtarı','Tercihler'],
 ['Bütçe sınırı koy','Bir bütçe sınırı belirlemek istiyorum.','range','Kaydırıcı','Üst sınır'],
 ['Randevu günü seç','Randevu için bir tarih seçmek istiyorum.','date','Tarih seçici','Randevu günü'],
 ['Taslağı kaldır','Taslağı kalıcı olarak silmek istiyorum.','confirm','Onay iletişim kutusu','Örnek taslak']
]
const cities='Adana Adıyaman Afyonkarahisar Ağrı Amasya Ankara Antalya Artvin Aydın Balıkesir Bilecik Bingöl Bitlis Bolu Burdur Bursa Çanakkale Çankırı Çorum Denizli Diyarbakır Edirne Elazığ Erzincan Erzurum Eskişehir Gaziantep Giresun Gümüşhane Hakkâri Hatay Isparta Mersin İstanbul İzmir Kars Kastamonu Kayseri Kırklareli Kırşehir Kocaeli Konya Kütahya Malatya Manisa Kahramanmaraş Mardin Muğla Muş Nevşehir Niğde Ordu Rize Sakarya Samsun Siirt Sinop Sivas Tekirdağ Tokat Trabzon Tunceli Şanlıurfa Uşak Van Yozgat Zonguldak Aksaray Bayburt Karaman Kırıkkale Batman Şırnak Bartın Ardahan Iğdır Yalova Karabük Kilis Osmaniye Düzce'.split(' ').sort((a,b)=>a.localeCompare(b,'tr'))
const sample=$('sample'),intent=$('intent')
function add(parent,tag,text='',cls=''){
 const e=document.createElement(tag);e.textContent=text;e.className=cls;parent.append(e);return e
}
function display(scroll=true){
 const result=choose(intent.value),id=result?.id
 const def=examples.find(x=>x[2]===id)
 sample.replaceChildren()
 Array.from($('examples').children).forEach((b,i)=>b.classList.toggle('on',examples[i][2]===id))
 $('name').textContent=def?.[3]||'Biraz daha bilgi gerekli'
 $('kind').textContent=id?'ÖNERİLEN BİLEŞEN':'NETLEŞTİRME'
 $('reason').textContent=result?.reason||'Tek seçim, çoklu seçim veya başka bir işlem belirt. Soldaki örneklerden birini de deneyebilirsin.'
 add(sample,'h2',def?.[4]||'Kaç seçim yapılacak?').id='question'
 const body=add(sample,'div'),out=add(sample,'output')
 const say=s=>out.textContent=s
 const input=(type,label)=>{const n=add(body,'input');n.type=type;n.setAttribute('aria-label',label);return n}
 if(id==='multi'||id==='single'||id==='toggle'){
  const names=id==='multi'?['Tasarım','Yazılım','Fotoğrafçılık']:id==='single'?['Standart','Hızlı','Mağazadan teslim']:['Bildirimler']
  const items=names.map((s,i)=>{
   const label=add(body,'label','','option'),n=add(label,'input')
   n.type=id==='single'?'radio':'checkbox';n.name='choice';n.value=s
   if(id==='toggle')n.setAttribute('role','switch')
   label.append(s);return n
  })
  body.onchange=()=>say(id==='toggle'?(items[0].checked?'Açık':'Kapalı'):items.filter(x=>x.checked).map(x=>x.value).join(' · ')||'Henüz seçim yok')
  body.onchange()
 }else if(id==='date'){
  const d=input('date','Tarih');d.oninput=()=>say(d.value?d.value.split('-').reverse().join('.'):'Tarih seçilmedi')
 }else if(id==='range'){
  const n=input('range','Üst sınır');n.max=5000;n.step=50;n.value=1500;n.oninput=()=>say(Number(n.value).toLocaleString('tr-TR')+' TL');n.oninput()
 }else if(id==='search'){
  const q=input('search','Şehir ara');q.placeholder='Şehir ara…'
  const list=add(body,'div');list.id='matches'
  q.oninput=()=>{
   list.replaceChildren()
   const hits=cities.filter(x=>normalizeTR(x).includes(normalizeTR(q.value)))
   say(hits.length+' sonuç')
   hits.forEach(city=>add(list,'button',city).onclick=()=>{q.value=city;list.replaceChildren();say('Seçildi · '+city)})
  };q.oninput()
 }else if(id==='confirm'){
  const dialog=add(body,'dialog');dialog.setAttribute('aria-label','Silme onayı')
  add(dialog,'h2','Taslak silinsin mi?');add(dialog,'p','Yalnızca bu örnek etkilenir.')
  add(dialog,'button','Vazgeç').onclick=()=>dialog.close()
  add(dialog,'button','Evet, sil','primary danger').onclick=()=>{dialog.close();open.hidden=true;open.style.display='none';say('Örnek taslak silindi.');add(body,'button','Geri al').onclick=()=>display(false)}
  const open=add(body,'button','Taslağı sil','primary danger');open.onclick=()=>dialog.showModal()
 }else{
  for(const i of [1,0])add(body,'button',i?'Tek seçim':'Çoklu seçim','primary').onclick=()=>use(i)
 }
 if(scroll&&innerWidth<=760)document.querySelector('.right').scrollIntoView()
}
function use(i){intent.value=examples[i][1];display()}
examples.forEach(([title],i)=>add($('examples'),'button',title).onclick=()=>use(i))
document.querySelector('form').onsubmit=e=>{e.preventDefault();display()}
$('clear').onclick=()=>{intent.value='';display(false);intent.focus()}
display(false)
