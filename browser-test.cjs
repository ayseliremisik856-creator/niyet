const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1360,height:900}})
try{
p.setDefaultTimeout(6000);p.setDefaultNavigationTimeout(45000)
const errors=[];p.on('pageerror',e=>errors.push(e))
await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
const snap=async()=>{}
const demo=i=>p.locator('#examples button').nth(i).click()
const check=async text=>assert.ok((await p.locator('output').innerText()).includes(text))
await snap(0)
await p.getByText('Tasarım',{exact:true}).click();await p.getByText('Yazılım',{exact:true}).click();await check('Tasarım · Yazılım');await snap(1)
await demo(1);await p.getByText('Standart').click();await p.getByText('Hızlı').click();await check('Hızlı');assert.equal(await p.locator(':checked').count(),1);await snap(2)
await demo(2);await check('81 sonuç');await p.fill('[type=search]','izmi');await snap(3);await p.getByText('İzmir',{exact:true}).click();await check('İzmir');await snap(4)
await demo(3);await p.getByRole('switch').click();await check('Açık');await snap(5)
await demo(4);await p.locator('[type=range]').press('ArrowRight');await check('1.550');await snap(6)
await demo(5);await p.fill('[type=date]','2027-05-17');await check('17.05.2027');await snap(7)
await demo(6);await p.getByText('Taslağı sil',{exact:true}).click();await p.keyboard.press('Escape');await p.getByText('Taslağı sil',{exact:true}).click();await p.getByText('Evet, sil').click();await check('silindi');await snap(8);await p.getByText('Geri al',{exact:true}).click()
await p.fill('textarea','Yardım istiyorum');await p.click('form button');await snap(9);await p.getByText('Tek seçim',{exact:true}).click()
await p.setViewportSize({width:390,height:844});await demo(0);await snap(10);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=390));assert.deepEqual(errors,[]);console.log('7 widgets + fallback + mobile OK')
}finally{await b.close()}
})()



