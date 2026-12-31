import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const {projects} = JSON.parse(await fs.readFile(new URL('../src/projects.json',import.meta.url)));
test('all seven project pages contain crawlable content and local images',async()=>{
  assert.equal(projects.length,7);
  assert.equal(new Set(projects.map(p=>p.slug)).size,7);
  for (const p of projects) {
    const html=await fs.readFile(`dist/client/projects/${p.slug}/index.html`,'utf8');
    assert.ok(html.includes(p.title));assert.ok(html.includes(p.tagline));assert.ok(html.includes(`https://www.letspets.co.kr/projects/${p.slug}`));
    for(const image of p.gallery) await fs.access(`dist/client${image.src}`);
  }
  for(const path of ['studio/index.html','privacy/index.html','app-ads.txt','sitemap.xml']) await fs.access(`dist/client/${path}`);
  assert.match(await fs.readFile('dist/client/app-ads.txt','utf8'),/google\.com, pub-\d+, DIRECT/);
});
test('swing golf ships Korean and English pages with store link, ads notice and share metadata',async()=>{
  const golf=projects.find(p=>p.slug==='swing-golf');
  for (const [path,copy,lang] of [['projects/swing-golf',golf.page,'ko'],['projects/swing-golf/en',golf.en,'en']]) {
    const html=await fs.readFile(`dist/client/${path}/index.html`,'utf8');
    for (const text of [`<html lang="${lang}">`,copy.seo.title,copy.seo.description,'id6796625813','AdMob',`rel="canonical" href="https://www.letspets.co.kr/${path}"`,'hreflang="en"',golf.shareImage]) assert.ok(html.includes(text),`${path}: ${text}`);
    assert.doesNotMatch(html,/받을 수 있는 링크가 없습니다|데이터 수집이 없습니다/);
  }
  for (const image of [golf.shareImage,golf.page.heroImage,golf.en.heroImage,...golf.en.gallery.map(g=>g.src)]) await fs.access(`dist/client${image}`);
});
