const fs = require('node:fs');
const read = file => fs.readFileSync(__dirname + '/' + file,'utf8').replace(/\r\n/g, '\n');
const template = '<style>' + read('widget.css') + '</style>' + read('widget.html');
const js = '/*!\n' + read('LICENSE') + '\n*/\n(() => {\n"use strict";\nconst TEMPLATE = ' + JSON.stringify(template) + ';\n' + read('core.js') + '\n' + read('widget.js') + '\n})();';
fs.writeFileSync(__dirname + '/bmi.js', js);
fs.writeFileSync(__dirname + '/index.html', read('page.html').replace('/*WIDGET*/', () => js));
