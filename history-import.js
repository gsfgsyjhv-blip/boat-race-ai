'use strict';
// Import explicitly authorized archived JSON files. Only historical RESULT records, not simulated pre-race observations.
const fs=require('node:fs'),path=require('node:path'),A=require('./auto-core');
if(process.env.BR_DATA_PERMISSION!=='yes')throw Error('利用条件を確認して BR_DATA_PERMISSION=yes を設定してください');
const files=process.argv.slice(2);if(!files.length)throw Error('許可済みの日別JSONファイルを指定してください');
const file=path.resolve(process.env.BR_STORE||'private-data/store.json'),store=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):A.emptyStore();if(store.schema!==4)throw Error('保存形式不正');let count=0;for(const f of files){const received=new Date().toISOString(),day=A.decodeDay(JSON.parse(fs.readFileSync(f,'utf8')),received);const results=day.results.filter(r=>r.history?.date<A.jstDate(new Date(received)));count+=results.length;A.merge(store,{snapshots:[],results},received);}fs.mkdirSync(path.dirname(file),{recursive:true,mode:0o700});fs.writeFileSync(file+'.tmp',JSON.stringify(store),{mode:0o600});fs.renameSync(file+'.tmp',file);console.log('過去結果取込件数（重複含む）:',count,'締切前予測用の過去記録は作成していません。');
