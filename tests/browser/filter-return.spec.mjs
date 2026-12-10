import {test,expect} from '@playwright/test';
for(const route of ['a','b']){
 test(route+': remembers filters across detail navigation/reload, and reset stays cleared',async({page})=>{
 await page.goto('demo-'+route+'.html');
 await page.getByLabel('Search items').fill('calculator');
 await page.getByLabel('Category',{exact:true}).selectOption('Calculators');
 await page.getByLabel('Maximum demo price ($)',{exact:true}).fill('30');
 if(route==='a'){
  await page.getByRole('link',{name:'View Study calculator',exact:true}).click();
  await page.getByRole('link',{name:'Back to cards',exact:true}).click();
 }else{
  await page.locator('summary').filter({hasText:'Study calculator'}).click();
 }
 await page.reload();
 await expect(page.getByLabel('Search items')).toHaveValue('calculator');
 await expect(page.getByLabel('Category',{exact:true})).toHaveValue('Calculators');
 await expect(page.getByLabel('Maximum demo price ($)',{exact:true})).toHaveValue('30');
 await expect(page.locator('#result-count')).toHaveText('2 available sample items.');
 await page.getByRole('button',{name:'Reset filters',exact:true}).click();await page.reload();
 await expect(page.getByLabel('Search items')).toHaveValue('');
 await expect(page.getByLabel('Category',{exact:true})).toHaveValue('');
 await expect(page.getByLabel('Maximum demo price ($)',{exact:true})).toHaveValue('');
 await expect(page.locator('#result-count')).toHaveText('5 available sample items.');
 await page.getByLabel('Search items').fill('no such fixture');
 await page.getByRole('button',{name:'Clear all filters',exact:true}).click();await page.reload();
 await expect(page.locator('#result-count')).toHaveText('5 available sample items.');
 });
}
test('A and B keep independent session filters',async({page})=>{
 await page.goto('demo-a.html');await page.getByLabel('Category',{exact:true}).selectOption('Books');
 await page.getByRole('link',{name:'B · List',exact:true}).click();
 await expect(page.getByLabel('Category',{exact:true})).toHaveValue('');
 await page.getByRole('link',{name:'A · Cards',exact:true}).click();
 await expect(page.getByLabel('Category',{exact:true})).toHaveValue('Books');
});
test('unavailable session storage does not block browsing',async({page})=>{
 await page.addInitScript(()=>{Object.defineProperty(window,'sessionStorage',{get(){throw Error('blocked');}});});
 await page.goto('demo-a.html');await expect(page.locator('#result-count')).toHaveText('5 available sample items.');
 await page.getByLabel('Search items').fill('calculator');await expect(page.locator('#result-count')).toHaveText('3 available sample items.');
});
