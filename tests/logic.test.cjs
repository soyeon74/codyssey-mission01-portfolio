// Node.js 내장 모듈만 사용. 브라우저 대신 최소 DOM 모형으로 상태/이벤트 로직 검증.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../js/main.js'), 'utf8');
class Element {
  constructor(id='') {
    this.id = id; this.value = ''; this.hidden = false; this.textContent = '';
    this.innerHTML = ''; this.dataset = {}; this.attrs = {}; this.events = {};
    this.children = []; this.offsetHeight = 100;
    const values = new Set();
    this.classList = {
      add: (v)=>values.add(v), remove: (v)=>values.delete(v), contains:(v)=>values.has(v),
      toggle: (v, force)=>{ const next = force ?? !values.has(v); if(next)values.add(v); else values.delete(v); return next; }
    };
  }
  setAttribute(key,val){this.attrs[key]=val}
  addEventListener(key,fn){this.events[key]=fn}
  append(el){this.children.push(el)}
  focus(){this.focused=true}
  fire(type, extras={}){return this.events[type]?.({target:this,preventDefault(){this.prevented=true},...extras})}
}
const createApp = async (initialResponse, storedTheme=null, systemDark=false) => {
  const elements = new Map();
  const get = (selector) => {if(!elements.has(selector))elements.set(selector,new Element(selector.replace(/^#/,'')));return elements.get(selector)};
  const fields = ['#name','#email','#message'].map(get);
  const form=get('#contact-form'); form.querySelectorAll=()=>fields;
  form.reset=()=>fields.forEach(el=>{el.value=''});
  const html=new Element(); const storage=new Map(); if(storedTheme)storage.set('portfolio-theme',storedTheme);
  let response=initialResponse;
  const systemThemeQuery = {matches:systemDark, listener:null,
    addEventListener(type,fn){if(type==='change')this.listener=fn},
    change(matches){this.matches=matches;this.listener?.({matches})}};
  const window={scrollY:0,innerHeight:800,events:{},
    matchMedia:(query)=>query==='(prefers-color-scheme: dark)'?systemThemeQuery:({matches:false,addEventListener(){}}),
    scrollTo({top}){this.scrollY=top; this.events.scroll?.()},addEventListener(key,fn){this.events[key]=fn}};
  const document={documentElement:html,querySelector:get,querySelectorAll:()=>[],createElement:()=>new Element(),addEventListener(){}};
  let requests=0;
  const context=vm.createContext({document,window,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    fetch:async()=>{requests++; if(response instanceof Error)throw response;return response},
    setTimeout,clearTimeout,AbortController,URL,console,Date});
  vm.runInContext(source,context);
  await new Promise(r=>setImmediate(r));
  return {get,html,window,storage,form,fields,systemThemeQuery,setResponse(r){response=r},requests:()=>requests,eval:(s)=>vm.runInContext(s,context)};
};
const success=(data)=>({ok:true,json:async()=>data});
const repos=[{name:'test-a',description:'Example',language:'Python',stargazers_count:2,html_url:'https://github.com/soyeon74/test-a'},{name:'test-b',language:'JavaScript',html_url:'https://github.com/soyeon74/test-b'}];
(async()=>{
  const app=await createApp(success(repos));
  assert.equal(app.get('#repo-status').textContent,'2개의 공개 프로젝트');
  assert.match(app.get('#repo-grid').innerHTML,/test-a/);
  app.get('#language-filter').value='Python';app.get('#language-filter').fire('change');
  assert.equal(app.get('#repo-status').textContent,'1개의 공개 프로젝트');
  assert.doesNotMatch(app.get('#repo-grid').innerHTML,/test-b/);
  assert.equal(app.requests(),1);
  // 테마: 상태, 클래스, data-theme, 접근성 버튼, 저장값이 같은지 확인한다.
  assert.equal(app.html.dataset.theme,'light');
  assert.equal(app.html.classList.contains('dark-mode'),false);
  assert.equal(app.get('#theme-toggle').attrs['aria-pressed'],'false');
  app.get('#theme-toggle').fire('click');
  assert.equal(app.html.dataset.theme,'dark');
  assert.equal(app.html.classList.contains('dark-mode'),true);
  assert.equal(app.storage.get('portfolio-theme'),'dark');
  assert.equal(app.get('#theme-toggle').attrs['aria-pressed'],'true');
  const reload=await createApp(success(repos),app.storage.get('portfolio-theme'));
  assert.equal(reload.html.dataset.theme,'dark');
  assert.equal(reload.html.classList.contains('dark-mode'),true);
  app.get('#theme-toggle').fire('click');
  assert.equal(app.html.dataset.theme,'light');
  assert.equal(app.html.classList.contains('dark-mode'),false);
  assert.equal(app.storage.get('portfolio-theme'),'light');
  assert.equal(app.get('#theme-toggle').attrs['aria-pressed'],'false');
  // 사용자 선택이 없을 때만 시스템 테마를 따르고 저장 선택은 시스템보다 우선한다.
  const system=await createApp(success(repos),null,true);
  assert.equal(system.html.dataset.theme,'dark');
  assert.equal(system.html.classList.contains('dark-mode'),true);
  system.systemThemeQuery.change(false);
  assert.equal(system.html.dataset.theme,'light');
  assert.equal(system.html.classList.contains('dark-mode'),false);
  const preferLight=await createApp(success(repos),'light',true);
  assert.equal(preferLight.html.dataset.theme,'light');
  assert.equal(preferLight.html.classList.contains('dark-mode'),false);
  preferLight.systemThemeQuery.change(true);
  assert.equal(preferLight.html.dataset.theme,'light');
  app.get('#menu-toggle').fire('click');assert.equal(app.get('#nav-menu').classList.contains('active'),true);
  app.get('#menu-toggle').fire('click');assert.equal(app.get('#nav-menu').classList.contains('active'),false);
  app.window.scrollY=60;app.window.events.scroll();assert.equal(app.get('.site-header').classList.contains('scrolled'),true);
  app.window.scrollY=300;app.window.events.scroll();assert.equal(app.get('#top-button').hidden,false);
  app.get('#top-button').fire('click');assert.equal(app.window.scrollY,0);
  let prevented=false;
  app.form.fire('submit',{preventDefault(){prevented=true}});
  assert.equal(prevented,true);assert.equal(app.get('#name-error').textContent,'필수 항목입니다.');
  // 부모 폼으로 버블링한 input 이벤트를 모의하고 event.target으로 필드를 전달한다.
  assert.equal(typeof app.form.events.input,'function');
  assert.equal(app.get('#name').events.input,undefined);
  app.form.fire('input',{target:new Element('unrelated')});
  assert.equal(app.get('#name-error').textContent,'필수 항목입니다.');
  app.get('#name').value='테스트';app.form.fire('input',{target:app.get('#name')});
  assert.equal(app.get('#name-error').textContent,'');
  app.get('#email').value='bad';app.form.fire('input',{target:app.get('#email')});
  assert.match(app.get('#email-error').textContent,/올바른 이메일/);
  app.get('#email').value='test@example.com';app.form.fire('input',{target:app.get('#email')});
  assert.equal(app.get('#email-error').textContent,'');
  app.get('#message').value='메시지';app.form.fire('input',{target:app.get('#message')});
  app.form.fire('submit');
  assert.equal(app.get('#form-success').hidden,false);assert.equal(app.get('#name').value,'');
  const empty=await createApp(success([]));assert.equal(empty.get('#repo-status').textContent,'표시할 프로젝트가 없습니다.');
  let rate=await createApp({ok:false,status:403});assert.match(rate.get('#repo-status').textContent,/요청 제한/);assert.equal(rate.get('#retry-button').hidden,false);
  rate.setResponse(success(repos));let request=rate.get('#retry-button').fire('click');
  assert.match(rate.get('#repo-status').textContent,/불러오는 중/);await request;
  assert.equal(rate.get('#repo-status').textContent,'2개의 공개 프로젝트');
  const network=await createApp(new Error('Network failure'));assert.match(network.get('#repo-status').textContent,/프로젝트를 불러올 수 없습니다/);
  const invalid=await createApp(success({bad:true}));assert.match(invalid.get('#repo-status').textContent,/올바른 데이터/);
  const unsafe=await createApp(success([{name:'<img src=x>',description:'<script>',html_url:'javascript:alert(1)'}]));
  assert.doesNotMatch(unsafe.get('#repo-grid').innerHTML,/<img|<script|javascript:/);
  assert.match(unsafe.get('#repo-grid').innerHTML,/&lt;img/);
  console.log('PASS: API loading/success/empty/error/retry/network/invalid/filter/escaping, theme class/data-theme/storage/system preference, menu toggle, scroll thresholds, delegated form input/validation/submission.');
})().catch(error=>{console.error(error);process.exit(1)});
