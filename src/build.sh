#!/bin/sh
# Joins the source files into the single-page game ../index.html and checks the script parses.
cd "$(dirname "$0")" && { cat head.html; cat a_core.js b_malin.js c_map.js d_rechnen.js e_ski.js f_chor.js g_trampolin.js z_loop.js; cat tail.html; } > ../index.html && node -e "
const s=require('fs').readFileSync('../index.html','utf8');const m=[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)];m.forEach((x,i)=>{try{new Function(x[1])}catch(e){console.log('script',i,e.message);process.exit(1)}});console.log('syntax ok')"
