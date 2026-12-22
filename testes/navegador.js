// Chromium do Playwright para os testes em Node. Se a versão pedida pelo pacote não estiver instalada (o ambiente do Claude traz
// outra, fixa), usa o Chromium que existir em PLAYWRIGHT_BROWSERS_PATH. No Actions a versão certa é instalada e nada muda.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
function reserva(){
 if(fs.existsSync(chromium.executablePath()))return undefined;
 const d=process.env.PLAYWRIGHT_BROWSERS_PATH;
 return ['chromium_headless_shell','chromium'].map(n=>path.join(d||'',n)).find(f=>d&&fs.existsSync(f)&&fs.statSync(f).isFile())}
module.exports={chromium:{launch:(o={})=>{const e=reserva();if(e)console.error('navegador: '+fs.realpathSync(e));return chromium.launch(e?{...o,executablePath:e}:o)}}};
