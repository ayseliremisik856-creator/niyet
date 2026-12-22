const {choose}=require('./engine.js')
const assert=require('node:assert/strict')
const cases=[
 ['3 seçenekten birini seçmek istiyorum','single'],
 ['81 il arasından birini seçsin','search'],
 ['tarih belirle','date'],['Birden çok seçeneği işaretle','multi'],
 ['Karanlık modu açıp kapat','toggle'],['Ses seviyesini ayarla','range'],
 ['Dosyayı silmek istiyorum','confirm'],['Birden fazla veya tek bir tane',null],
 ['güzel yap',null],['',null],['BİRDEN FAZLA','multi'],['100 seçenekten birini seç','search']
]
for(const [q,id] of cases)assert.equal(choose(q)?.id??null,id,q)
console.log(cases.length+' niyet testi geçti')
assert.equal(choose('Tek bir ilgi alanı seç').id,'single');assert.equal(choose('3 seçenek arasında birini seç').id,'single')
