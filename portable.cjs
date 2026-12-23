const fs=require('fs'),dir='dist/'
let html=fs.readFileSync(dir+'index.html','utf8')
const data=(file,mime)=>'data:'+mime+';base64,'+fs.readFileSync(dir+file).toString('base64')
const js=fs.readFileSync(dir+html.match(/src="\/([^"]+\.js)"/)[1],'utf8')
const css=fs.readFileSync(dir+html.match(/href="\/([^"]+\.css)"/)[1],'utf8')
const urls=Object.fromEntries(fs.readdirSync(dir).filter(f=>f.endsWith('.pdf')).map(f=>['/'+f,data(f,'application/pdf')]))
html=html.replace(/<script .*?<\/script>/,'').replace(/<link [^>]*stylesheet[^>]*assets[^>]*>/,()=>'<style>'+css+'</style>').replace('/favicon.svg',data('favicon.svg','image/svg+xml')).replace('</body>',()=>'<script type="module">'+js.replaceAll('/images/portrait.webp',data('images/portrait.webp','image/webp')).replace(/<\/script/gi,'<\\/script')+'</script><script>const docs='+JSON.stringify(urls)+';document.addEventListener("click",e=>{const a=e.target.closest("a[download]");if(!a)return;const path=a.getAttribute("href");if(docs[path]){a.download=path.slice(1);a.href=docs[path]}},true)</script></body>')
if(!html.includes('<style>')||!html.includes('Byte terminal')||html.includes('href="/assets'))throw new Error('Check bundle')
fs.writeFileSync('Portfolio.html',html)

