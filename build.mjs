// Run from the repository root with esbuild 0.25.12 on PATH, or pass its path as the first argument.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const files=["style.css","welcome.css","wish.css","mart.css","friends.css","club35.css","exam40.css","style45.css","style50.css","style60.css","style70.css","style80.css","style90.css","style100.css","book102.css","layout103.css","eleven.css","refine.css"]
const exe=process.argv[2]||'esbuild'
execFileSync(exe,['app.js','--bundle','--format=esm','--target=es2022','--charset=utf8','--minify-whitespace','--keep-names','--outfile=course.js'],{stdio:'inherit'})
fs.writeFileSync('course.css',files.map(f=>fs.readFileSync(f,'utf8')).join('\n'))

await import('./pack.mjs')
