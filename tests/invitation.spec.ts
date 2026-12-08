import {test,expect} from '@playwright/test';
test('complete opening, countdown, links and calendar',async({page})=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.setViewportSize({width:1440,height:1000});await page.goto('/');await page.screenshot({path:'test-results/envelope-desktop.png'});
 await expect(page.getByRole('dialog')).toBeVisible();await page.getByRole('button',{name:'Tap seal to open the wedding invitation'}).click();
 const ribbon=page.getByRole('button',{name:'Untie the ribbon and enter the invitation'});await expect(ribbon).toBeVisible();await page.screenshot({path:'test-results/gates-desktop.png'});await ribbon.click();await expect(page.getByRole('dialog')).toHaveCount(0);
 await expect(page.getByRole('heading',{level:1})).toContainText('Tejendra');await expect(page.locator('#invitation-title')).toBeFocused();
 await page.screenshot({path:'test-results/hero-desktop.png'});
 await expect(page.getByRole('timer')).toHaveAttribute('aria-label',/days/);
 const before=await page.locator('.time-unit').last().innerText();await expect.poll(()=>page.locator('.time-unit').last().innerText()).not.toBe(before);
 await expect(page.locator('.event-card')).toHaveCount(4);
 await expect(page.getByRole('link',{name:'Get Directions Google Maps'})).toHaveAttribute('href',/BAPS\+Swaminarayan\+Mandir\+Nadiad/);
 const calendar=await page.request.get('/tejendra-jemini-wedding.ics');expect(calendar.ok()).toBeTruthy();expect(await calendar.text()).toContain('DTSTART:20270126T063000Z');
 await page.getByRole('button',{name:'Pause ambient motion'}).click();await expect(page.locator('.ambient canvas')).toHaveCount(0);
 await page.screenshot({path:'test-results/full-desktop.png',fullPage:true});expect(errors).toEqual([]);
});
for(const width of [360,390,430,768,1280,1920])test(`layout and navigation at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:844});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await page.getByRole('button',{name:'Skip introduction'}).click();
 await expect(page.locator('.ambient canvas')).toHaveCount(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 for(const id of ['couple','celebrations','venue']){await page.locator(`#${id}`).scrollIntoViewIfNeeded();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}
 if(width===390){await page.screenshot({path:'test-results/full-mobile.png',fullPage:true});}
 await page.getByRole('button',{name:'Open the invitation again'}).click();await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);
});
