// Niyet eşleştirme, tarayıcıda ve Node testlerinde aynı kuralları kullanır.
function normalizeTR(s){
 return s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
}
const rules=[
 ['confirm',/\bsil\b|silmeyi|silmek|silsin|silinsin|kaldir|geri alinamaz|hesabi sil|iptal et|kalici sil/,'Geri alınması zor bir işlem için açık onay gerekir.'],
 ['range',/\baralik|\d+ (ile )?\d+ arasinda\b|kaydir|minimum|maksimum|ses seviye|parlaklik|butce|fiyat sinir/,'Bir sınırı ayarlarken değeri ve iki ucu birlikte görmek gerekir.'],
 ['date',/tarih|takvim|randevu|hangi gun/,'Gün, ay ve yıl tek bir tarih alanında doğrulanabilir.'],
 ['multi',/birden (cok|fazla)|coklu|istedigi kadar|birkac|bir kac|en az iki|favorileri|tumunu|hepsini/,'Bağımsız seçeneklerin birkaçı aynı anda işaretlenebilir.'],
 ['toggle',/acmak|kapatmak|acsin|kapatsin|acip kapa|ac kapa|kapatip ac|acilsin|devre disi|etkinlestir|bildirimleri ac|karanlik mod|anahtar/,'İki durumlu bir ayarın etkisi hemen görülür.'],
 ['search',/\bara(ya|ma|sin\b|rak|t)|yuzlerce|uzun liste|sehir|illerden|ulke|filtrele/,'Uzun bir listeyi yazarak daraltmak tarama yükünü azaltır.'],
 ['single',/\bbirini|\btek (bir|sec|tercih)|yalniz(ca)? bir|sadece bir|bir tane|bir secenek|tekini|birisi/,'Bir seçim diğerini kaldırır. Tüm alternatifler görünür kalır.']
]
function choose(input){
 const s=normalizeTR(input)
 const count=Number(s.match(/(\d+) (farkli )?(secenek|urun|il\b|alternatif|oge|kayit)/)?.[1]||0)
 const matches=rules.filter(([,re])=>re.test(s))
 if(count>7&&!matches.some(m=>m[0]==='search'))matches.push(rules[5])
 const ids=matches.map(m=>m[0])
 if(!ids.length&&count>1)return {id:"single",reason:"Az sayıda seçeneği yan yana karşılaştırmak kolaydır. Tek seçim varsayıldı."};
 if(!ids.length||ids.includes('multi')&&ids.includes('single'))return null
 let result=matches[0]
 if(ids.includes('search')&&ids.includes('single')&&ids.every(x=>['search','single'].includes(x)))result=rules[5]
 return {id:result[0],reason:result[2],signal:s.match(result[1])?.[0]||count+' seçenek'}
}
if(typeof module!=='undefined')module.exports={choose}



