const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = vm.createContext({console});
for (const name of ['config/rules.js','engine/game.js','tests/rules.js']) {
  vm.runInContext(fs.readFileSync(path.resolve(__dirname,'..',name),'utf8'),context,{filename:name});
}
context.suite(name=>console.log('PASS', name));
