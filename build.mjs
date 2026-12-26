// Rebuilds index.html from app.jsx, app.css and fx.js
import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
const out=await build({entryPoints:['app.jsx'],bundle:true,minify:true,jsx:'automatic',write:false,outdir:'out',define:{'process.env.NODE_ENV':'"production"'}})
const file=ext=>out.outputFiles.find(f=>f.path.endsWith(ext)).text
const safe=s=>s.replaceAll('</script','<\\/script')
const head=readFileSync('index.html','utf8').split('<style>')[0]
writeFileSync('index.html',`${head}<style>${file('.css')}</style></head><body><div id="root"></div><script>${safe(file('.js'))}</script><script>${readFileSync('fx.js','utf8')}</script></body></html>`)
console.log('index.html updated')
