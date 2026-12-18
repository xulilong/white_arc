// Refresh the pinned browser bundles. The regular build uses the checked-in files.
'use strict';
const fs=require('node:fs'),path=require('node:path'),esbuild=require('esbuild');
const root=path.resolve(__dirname,'..'),vendor=path.join(root,'vendor'),src=path.join(root,'src');
const zipRoot=path.resolve(path.dirname(require.resolve('fflate')),'..');
if(esbuild.version!=='0.25.12'||require(path.join(zipRoot,'package.json')).version!=='0.8.3')
 throw Error('Use esbuild@0.25.12 and fflate@0.8.3');
function bundle(entry,globalName,file,license){
 const result=esbuild.buildSync({
  stdin:{contents:entry,resolveDir:root},bundle:true,write:false,format:'iife',
  platform:'browser',minify:true,legalComments:'none',globalName,
  nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean).map(p=>path.resolve(p))
 });
 const notice=fs.readFileSync(path.join(vendor,license),'utf8').trim();
 fs.writeFileSync(path.join(vendor,file),'// '+entry+'\n/*\n'+notice+'\n*/\n'+result.outputFiles[0].text);
}
const symbols=new Set();
for(const file of fs.readdirSync(src).filter(f=>f.endsWith('.js'))){
 const text=fs.readFileSync(path.join(src,file),'utf8');
 for(const match of text.matchAll(/\bT\.(\w+)/g))symbols.add(match[1]);
}
bundle('export {'+[...symbols].sort().join(',')+'} from "./vendor/three.module.js"',
 'THREE','three.arc.min.js','THREE-LICENSE');
fs.copyFileSync(path.join(zipRoot,'LICENSE'),path.join(vendor,'fflate-LICENSE'));
bundle('export {gunzipSync} from "fflate"','ArcZip','fflate.arc.min.js','fflate-LICENSE');
