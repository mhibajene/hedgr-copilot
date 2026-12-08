// HOME-SOFTHALO-RATESLIDER-BUNDLE-001 RED amendment register (§406 / P1 / P2 / P3):
// currency-insight unit/E2E: retire old arrows/deltas/two-date rows, details, limits,
// compact descriptions; replace with exact card/stops/fixed-rate/state checks.
// simulation-currency-insight: retire comparison API; retain decimal rounding,
// finite/invalid, zero/pending and immutable inputs via three-stop/fixed-rate cases.
// dashboard.page: old inline delta -> prescribed launcher; only S18 replaced region
// is normalised. Both fixed non-journey hashes, roots/digest and earn controls stay.
// home-stability-claims: SC9 exact state limits; SC14 exact bounded source reversals
// for page/Daniel/Sarah/CurrencyInsight; SC10 and other pins remain exact.
// sarah-home: only CurrencyInsight exact reversal; all other pins stay exact.
// daniel-home unit/E2E: chart/list scopes move under hero with every row/date kept;
// DOM order inserts chart before as-of; no new controls in preserved Home content.
// activity-visualiser/home-cohesion: closed dialogs excluded from visible counts.
// shared-baseline/wallet-redesign: retired delta -> positive card/slider/explanation;
// all ordinary route, storage, keyboard and disclosure controls retained.
// sarah-home: as-of/due time scopes follow the named elements after chart relocation.
// Chart finite-geometry selectors retain the stepped line separately from its wash.
// first-deposit: additive wash/latest/decorative/order contracts. Example tick
// assertions were already absent; own-simulation and legacy ticks stay exact.
// AC6 below counts visible/accessible content by state and heading/launcher role;
// Home facts once, modal explanation once when open, non-ZMW fixed-rate once.
// Card figures may repeat Home while open; the polite modal figure is separate.
import { expect, test, type Page } from '@playwright/test';
import { DAILY_RATE, REFERENCE_RATE_RESPONSE, useReferenceRateFixture } from './helpers/reference-rate';
const ROUTES=['/dashboard-synthetic-journey','/dashboard?journey=class-a-val-002'];
const NOW=Date.parse('2026-10-15T12:00:00Z');
const FIRST=Date.parse('2026-10-08T12:00:00Z');const NEXT=Date.parse('2026-10-09T12:00:00Z');
const LIMIT='Three example rates. Not a live rate and not a forecast.';
const MEANING='The dollar amount is the same at each rate. The rate sets the local figure.';
const PAIRED="The US dollar amount hasn't changed; only the rate has.";
const TODAY_ONLY='The USD amount is shown at the daily rate for 4 December 2026.';
const CALC='Your US dollar amount is multiplied by each example rate and rounded to two decimal places. Deposits, withdrawals, fees and spreads are not included. This is not your account history or live market data. No money moves.';
const DAILY_CAPTION='Shown at the daily rate for 4 December 2026.';
const DAILY_LIMIT='Two what-if rates, 10% either side of the daily rate. Not a forecast and not a likely range.';
const DAILY_CALC='These figures use the daily rate from Exchange Rate API, which updates about once a day. Each US dollar amount is converted at that rate. A deposit keeps the rate from the day it was recorded. They are not your account history.';
const INVARIANT='He made two deposits and none since. The chart below shows each kwacha figure, using the example rate for its date.';
const row=(type:'deposit'|'withdrawal',amount:number,at:number)=>({txn_ref:`${type}-${at}`,type,status:'settled',amount_usd:amount,amount_zmw:amount*27,fx_rate:27,created_at:at,updated_at:at});
const rows=[row('deposit',500,FIRST),row('withdrawal',20,NEXT)];
test.use({timezoneId:'UTC'});
test.beforeEach(async({page,context})=>{
 await context.route('**/*',r=>['localhost','127.0.0.1','::1'].includes(new URL(r.request().url()).hostname)?r.continue():r.abort());
 await page.clock.install({time:NOW});await page.clock.setFixedTime(NOW);await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/login');await page.getByPlaceholder('you@example.com').fill('rate-slider@hedgr.test');await page.getByRole('button',{name:'Continue',exact:true}).click();await expect(page).toHaveURL(/\/dashboard$/);
});
async function seed(page:Page,state:string,currency='ZMW',priorRate?:number){
 await page.goto('/api/policy');await page.evaluate(({state,currency,rows,FIRST,NEXT,priorRate,rates})=>{
  localStorage.setItem('hedgr:ledger',JSON.stringify({version:2,transactions:rows}));
  if(state==='no-visit')localStorage.removeItem('hedgr:last-home-visit');else localStorage.setItem('hedgr:last-home-visit',String(state==='no-change'?NEXT+1:FIRST+1));
  localStorage.setItem('hedgr.simulation.display-currency',currency);
  const visit=Number(localStorage.getItem('hedgr:last-home-visit'));
  if(priorRate===undefined) localStorage.removeItem('hedgr:example-rate-history');
  else localStorage.setItem('hedgr:example-rate-history',JSON.stringify({visit,rate:priorRate}));
  localStorage.removeItem('hedgr:reference-rate-history');
  if (priorRate===24.5 || priorRate===29.5) {
   localStorage.setItem('hedgr:reference-rate-history',JSON.stringify({
    visit, provider:'ExchangeRate-API', asOf:'2026-10-08T00:02:32.000Z', rates:{...rates,ZMW:priorRate},
   }));
  }
 },{state,currency,rows,FIRST,NEXT,priorRate,rates:REFERENCE_RATE_RESPONSE.rates});
}
async function visibleText(page:Page){return page.locator('main').evaluate(main=>{
 const clone=main.cloneNode(true) as HTMLElement;clone.querySelector('label[for="dashboard-example-picker"]')?.parentElement?.remove();
 clone.querySelectorAll('dialog:not([open]),details:not([open]),.sr-only,[aria-hidden="true"]').forEach(n=>n.remove());return clone.textContent!;
});}
function once(text:string,claim:string,count=1){expect(text.split(claim).length-1,claim).toBe(count);}
async function retained(page:Page,kind:string,state:string){
 const text=await visibleText(page);
 once(text,kind==='own'?DAILY_CAPTION:'Example figure, not a quote');
 if(kind==='daniel'){once(text,INVARIANT);once(text,'Example rate: ZMW 27 per US dollar. Not a live rate.');}
 else if(kind==='sarah'){once(text,'Fictional course fee. This figure is not a payment quote. This read does not establish whether Sarah can pay the fee.');once(text,'Due 1 Oct 2027.');}
 else{
  once(text,state==='no-change'?'Includes your simulated activity.':state==='no-visit'?'This simulated withdrawal is included in the balance above.':"1 new simulated entry since your last visit. It's included in the balance above.");
  once(text,'This is what happened in your simulation. It doesn’t tell you what will happen next.');
  if(state==='no-change')once(text,'No changes since your last visit');
 }
}
for(const [width,scale] of [[1440,1],[390,1],[320,2]])test(`HOME-SOFTHALO-RATESLIDER-BUNDLE-001 AC1 AC2 AC6 ${width}`,async({page},info)=>{
 test.setTimeout(180000);await useReferenceRateFixture(page);await page.setViewportSize({width,height:1000});
 for(const route of ROUTES)for(const cell of [
  {kind:'own',state:'no-visit',currency:'ZMW'},
  {kind:'own',state:'returning',currency:'ZMW',priorRate:24.5},
  {kind:'own',state:'returning',currency:'ZMW',priorRate:29.5},
  {kind:'own',state:'no-change',currency:'ZMW',priorRate:27},
  {kind:'daniel',state:'no-visit',currency:'ZMW'},{kind:'sarah',state:'no-visit',currency:'ZMW'},
  ...['KES','NGN','GHS','PHP'].map(currency=>({kind:'own',state:'returning',currency})),
 ]){
  const {kind,state,priorRate}=cell;const currency=cell.currency as keyof typeof DAILY_RATE;await seed(page,state,currency,priorRate);await page.goto(`${route}${route.includes('?')?'&':'?'}example=${kind}`);
  await page.getByTestId(kind==='own'?'usd-balance':`${kind}-read-figure`).waitFor();await page.evaluate(scale=>document.documentElement.style.fontSize=`${16*scale}px`,scale);
  const chart=page.getByTestId('example-line-chart');await expect(chart).toHaveCount(1);await expect(chart.locator('[data-chart-wash]')).toHaveCount(1);await expect(chart.locator('[data-chart-selected]')).toHaveCount(1);
  if(kind==='own'){
   await expect(chart).toHaveAttribute('data-vis-scale-state','plot');
   await expect(chart.getByTestId('vis-scale-fallback')).toHaveCount(0);
   await expect(chart.locator('[data-chart-selected]')).toHaveAttribute('data-event-id',rows[1].txn_ref);
  }
  const plot=chart.locator('[class*="visualiserPlot"]');await expect(plot).toHaveCSS('height',`${width===1440?180:160*scale}px`);
  await expect(chart.locator('[data-chart-selected]')).toHaveCSS('background-color','rgb(180, 132, 108)');
  await expect(chart.locator('[data-chart-selected]')).toHaveAttribute('aria-hidden','true');
  await expect(chart.locator('[data-chart-wash]')).toHaveCSS('fill','rgb(31, 39, 71)');
  await expect(chart.locator('[data-testid="dashboard-position-line-visit"]')).toHaveCount(0);
  if(kind!=='own')expect(await chart.evaluate(n=>n.previousElementSibling?.getAttribute('data-component'))).toBe('HomeHero');
  if(kind==='own')await expect(page.getByTestId('local-balance-caption')).toHaveText(DAILY_CAPTION);
  await retained(page,kind,state);const launcher=page.getByRole('button',{name:'Currency context',exact:true});await expect(launcher).toHaveCount(kind==='sarah'?0:1);
  await expect(page.getByRole('heading',{name:'Currency context',exact:true})).toHaveCount(0);
  const before=await visibleText(page);once(before,MEANING,0);once(before,kind==='own'?DAILY_LIMIT:LIMIT,0);once(before,PAIRED,0);once(before,TODAY_ONLY,0);
  const usdFigure=kind==='sarah'?'$1,000.00':kind==='daniel'?'$800.00':'$480.00';
  once(before,usdFigure);
  const localRate=kind==='own'?REFERENCE_RATE_RESPONSE.rates[currency]:27;
  const homeLocal=kind==='sarah'?'≈ ZMW 5,999.94':`≈ ${currency} ${((kind==='sarah'?1000:kind==='daniel'?800:480)*localRate).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
  once(before,homeLocal);
  if(kind==='sarah'){await expect(page.getByRole('slider')).toHaveCount(0);continue;}
  await expect(launcher).toHaveAccessibleDescription(kind==='own'?'What if the daily rate moved?':'Try example exchange rates');expect((await launcher.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await launcher.focus();await page.keyboard.press('Enter');
  const dialog=page.getByRole('dialog',{name:'Currency context',exact:true});await expect(dialog).toBeVisible();await expect(page.getByRole('heading',{level:2,name:'Currency context',exact:true})).toHaveCount(1);
  // The one Home launcher remains in the DOM; the native dialog owns keyboard focus.
  await expect(page.getByRole('button',{name:'Currency context',exact:true})).toHaveCount(1);
  await retained(page,kind,state);const openText=await visibleText(page);
  const own=kind==='own';
  const ownZmw=own&&currency==='ZMW';
  once(openText,MEANING,own?0:1);
  once(openText,own?DAILY_LIMIT:LIMIT);
  const paired=ownZmw&&(priorRate===24.5||priorRate===29.5);
  if(paired){
   const sentence=`The same $480.00 shows as ZMW ${(480*priorRate).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})} at the 8 October 2026 rate and ${homeLocal.slice(2)} at the 4 December 2026 rate. The US dollar amount hasn't changed; only the rate has.`;
   once(openText,sentence);
   const comparison=dialog.getByText(sentence,{exact:true});
   await expect(comparison).toHaveCount(1);
   await expect(comparison).toBeVisible();
   once(openText.replace(sentence,''),usdFigure,2);
   await expect(page.getByTestId('dashboard-balance').getByText(usdFigure,{exact:true})).toHaveCount(1);
   await expect(dialog.getByTestId('currency-rate-card').getByText(usdFigure,{exact:true})).toHaveCount(1);
  }else{
   once(openText,usdFigure,2);
  }
  once(openText,homeLocal,2);
  if(own){
   const exact=async(text:string,count=1)=>{
    const line=dialog.getByText(text,{exact:true});
    await expect(line).toHaveCount(count);
    if(count) await expect(line).toBeVisible();
   };
   await expect(dialog.getByText('Daily rate',{exact:true}).and(dialog.locator('span'))).toBeVisible();
   await exact(`1 USD = ${DAILY_RATE[currency]} ${currency}`);
   await exact('As of 4 December 2026. Not a live rate.');
   await exact(DAILY_LIMIT);
   await exact('Daily rate on 8 October 2026',paired?1:0);
   await exact('Daily rate on 4 December 2026',paired?1:0);
   await exact('The USD amount is shown at the daily rate for 4 December 2026.',paired?0:1);
   expect(await dialog.getByTestId('currency-rate-card').count()).toBe(1);
   once(before,'Not a live rate');once(openText,'Not a live rate',2);
  }
  const slider=dialog.getByRole('slider',{name:own?'What if the daily rate moved?':'Try an example rate'});await expect(slider).toHaveCount(1);
  const usd=kind==='daniel'?800:480;
  const amount=(usd*localRate).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});await expect(dialog.getByTestId('currency-rate-figure')).toHaveText(`≈ ${currency} ${amount}`);
  await expect(dialog.getByTestId('currency-rate-figure')).toHaveAttribute('aria-live','polite');
  await expect(slider).toHaveAttribute('type','range');await expect(slider).toHaveAttribute('step','1');await expect(slider).toHaveValue('1');await expect(slider).toHaveAttribute('aria-valuetext',own?`Example rate: 1 USD = ${DAILY_RATE[currency]} ${currency}.`:`Example rate ZMW 27 per US dollar, about ZMW ${amount}`);
  expect((await slider.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  const back=dialog.getByRole('button',{name:'Back to Home'});
  await expect(back).toBeFocused();
  await page.keyboard.press('Shift+Tab');await expect(dialog.locator('summary')).toBeFocused();
  await page.keyboard.press('Tab');await expect(back).toBeFocused();
  await page.keyboard.press('Tab');await expect(slider).toBeFocused();
  expect(await slider.evaluate(n=>getComputedStyle(n).outlineStyle)).toBe('solid');
  const twoDecimals=(v:number)=>v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  const lower=own?localRate*0.9:24.5;const higher=own?localRate*1.1:29.5;
  await page.keyboard.press('ArrowLeft');await expect(slider).toHaveValue('0');await expect(dialog.getByTestId('currency-rate-figure')).toHaveText(`≈ ${currency} ${twoDecimals(usd*lower)}`);
  if(own)await expect(slider).toHaveAttribute('aria-valuetext',`Example rate: 1 USD = ${twoDecimals(lower)} ${currency}.`);
  await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowRight');await expect(slider).toHaveValue('2');await expect(dialog.getByTestId('currency-rate-figure')).toHaveText(`≈ ${currency} ${twoDecimals(usd*higher)}`);
  if(own)await expect(slider).toHaveAttribute('aria-valuetext',`Example rate: 1 USD = ${twoDecimals(higher)} ${currency}.`);
  if(own&&currency!=='ZMW')await expect(dialog).not.toContainText(/ZMW|Three example rates/);
  await expect(dialog.getByTestId('currency-rate-figure')).toHaveCSS('transition-duration','0s');
  const calculation = own ? DAILY_CALC : CALC;
  const summary=dialog.locator('summary');await summary.focus();await page.keyboard.press('Enter');await expect(dialog.getByText(calculation,{exact:true})).toBeVisible();once(await visibleText(page),calculation);
  await page.keyboard.press('Tab');await expect(dialog.getByRole('button',{name:'Back to Home'})).toBeFocused();await page.keyboard.press('Shift+Tab');await expect(summary).toBeFocused();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  expect(await dialog.evaluate(n=>n.scrollWidth-n.clientWidth)).toBeLessThanOrEqual(1);
  if(route===ROUTES[0]&&currency==='ZMW'&&state==='no-visit')await page.screenshot({path:info.outputPath(`${kind}-${width}-modal.png`),fullPage:true});
  await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();await expect(launcher).toBeFocused();await retained(page,kind,state);
  await launcher.click();await expect(slider).toHaveValue('1');
  await dialog.getByRole('button',{name:'Back to Home'}).press('Enter');
  await expect(dialog).not.toBeVisible();await expect(launcher).toBeFocused();
 }
});
test('HOME-SOFTHALO-RATESLIDER-BUNDLE-001 AC3 AC4',async({page})=>{
 await seed(page,'no-visit');await page.goto('/dashboard-synthetic-journey?example=daniel');
 const launcher=page.getByRole('button',{name:'Currency context',exact:true});await launcher.click();
 const slider=page.getByRole('slider',{name:'Try an example rate'});await expect(slider).toHaveValue('1');
 await expect(slider).toHaveAttribute('aria-valuetext','Example rate ZMW 27 per US dollar, about ZMW 21,600.00');
 await slider.focus();await page.keyboard.press('ArrowLeft');await expect(page.getByTestId('currency-rate-figure')).toHaveText('≈ ZMW 19,600.00');
 await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowRight');await expect(page.getByTestId('currency-rate-figure')).toHaveText('≈ ZMW 23,600.00');
 await page.keyboard.press('Escape');await expect(launcher).toBeFocused();await launcher.click();await expect(slider).toHaveValue('1');
});
