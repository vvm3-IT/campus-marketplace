import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
async function openItem(page,route){
 await page.goto('demo-'+route+'.html');
 await page.getByLabel('Search items').fill('calculator');
 await page.getByLabel('Category',{exact:true}).selectOption('Calculators');
 await page.getByLabel('Maximum demo price ($)',{exact:true}).fill('30');
 await expect(page.locator('#result-count')).toHaveText('2 available sample items.');
 if(route==='a')await page.getByRole('link',{name:'View Study calculator',exact:true}).click();
 else await page.locator('summary').filter({hasText:'Study calculator'}).click();
 await expect((route==='b'?page.locator('details[open]'):page.locator('main')).getByText('No pickup time proposed',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Review demo inquiry',exact:true}).click();
}
for(const route of ['a','b']){
 test(route+': filters, cancel, save once, reload exact reference/price and shared history',async({page})=>{
 await openItem(page,route);
 await page.getByRole('button',{name:'Cancel',exact:true}).click();
 expect(await page.evaluate(()=>localStorage.getItem('campus-marketplace:demo-inquiries:v1'))).toBeNull();
 await page.getByRole('button',{name:'Review demo inquiry',exact:true}).click();
 await page.getByRole('button',{name:'Save demo inquiry',exact:true}).click();
 const ref=await page.locator('#saved .reference').innerText();
 await expect(page.locator('#saved')).toContainText('$25.00');
 await expect(page.locator('#saved')).toContainText('Unconfirmed — demo inquiry only');
 await page.getByRole('link',{name:'Find it in inquiry history',exact:true}).click();
 await page.reload();
 await expect(page.locator('#history-list')).toContainText(ref);
 await expect(page.locator('#history-list')).toContainText('$25.00');
 await expect(page.locator('.history-record')).toHaveCount(1);
 await page.goto('demo-'+(route==='a'?'b':'a')+'.html');
 await page.getByRole('link',{name:'Inquiry history',exact:true}).click();
 await expect(page.locator('#history-list')).toContainText(ref);
 await page.evaluate(()=>localStorage.setItem('unrelated','keep'));
 await page.getByRole('button',{name:'Clear demo inquiries',exact:true}).click();
 await page.getByRole('button',{name:'Keep history',exact:true}).click();
 await page.reload();await expect(page.locator('#history-list')).toContainText(ref);
 await page.getByRole('button',{name:'Clear demo inquiries',exact:true}).click();
 await page.getByRole('button',{name:'Yes, clear demo inquiries',exact:true}).click();
 await page.reload();await expect(page.locator('.history-record')).toHaveCount(0);
 expect(await page.evaluate(()=>localStorage.getItem('unrelated'))).toBe('keep');
 });
 test(route+': no-results recovery, keyboard, phone and axe',async({page})=>{
 await page.setViewportSize({width:320,height:844});await page.goto('demo-'+route+'.html');
 await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
 await page.keyboard.press('Enter');
 await page.getByLabel('Search items').fill('zzzz');await expect(page.getByRole('heading',{name:'No matching items'})).toBeVisible();
 await page.getByRole('button',{name:'Reset filters'}).click();await expect(page.getByLabel('Search items')).toBeFocused();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
 await page.setViewportSize({width:390,height:844});await openItem(page,route);
 await expect(page.getByRole('button',{name:'Cancel',exact:true})).toBeFocused();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
 await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:'Review demo inquiry'})).toBeFocused();
 });
}
test('invalid/sold item IDs have no save action',async({page})=>{
 for(const id of ['missing','calc-04']){
 await page.goto('demo-detail.html?item='+id);await expect(page.getByRole('alert')).toContainText('missing or sold');
 await expect(page.getByRole('button',{name:'Review demo inquiry'})).toHaveCount(0);
 }
});
test('blocked writes preserve preview and do not claim success',async({page})=>{
 await page.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('blocked');};});
 await openItem(page,'a');await page.getByRole('button',{name:'Save demo inquiry'}).click();
 await expect(page.locator('#save-error')).toContainText('No inquiry is confirmed');
 await expect(page.locator('#saved')).toHaveCount(0);await expect(page.locator('#preview')).toBeVisible();
});
test('corrupt history is not overwritten and can explicitly clear',async({page})=>{
 await page.goto('demo-history.html');await page.evaluate(()=>localStorage.setItem('campus-marketplace:demo-inquiries:v1','broken'));
 await openItem(page,'b');await page.getByRole('button',{name:'Save demo inquiry'}).click();
 await expect(page.locator('#save-error')).toContainText('No saved data was changed');
 expect(await page.evaluate(()=>localStorage.getItem('campus-marketplace:demo-inquiries:v1'))).toBe('broken');
 await page.getByRole('button',{name:'Cancel',exact:true}).click();await page.goto('demo-history.html');
 await expect(page.locator('#history-status')).toContainText('cannot be read');
 await page.getByRole('button',{name:'Clear demo inquiries',exact:true}).click();
 await page.getByRole('button',{name:'Yes, clear demo inquiries',exact:true}).click();
 await expect(page.locator('#history-status')).toContainText('0 saved');
});
test('budget error and missing pickup area remain explicit',async({page})=>{
 await page.goto('demo-b.html');await page.getByLabel('Maximum demo price ($)',{exact:true}).fill('-1');
 await expect(page.getByLabel('Maximum demo price ($)',{exact:true})).toHaveAttribute('aria-invalid','true');
 await expect(page.locator('#result-count')).toContainText('zero or more');
 await page.getByRole('button',{name:'Reset filters'}).click();
 await page.locator('summary').filter({hasText:'Compact calculator'}).click();
 await expect(page.locator('details[open]').getByText('Area not supplied',{exact:true})).toBeVisible();
});
