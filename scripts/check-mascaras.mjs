#!/usr/bin/env node
/* check-mascaras.mjs: testa máscara, dígito verificador e faixa
   de data e hora de js/mascaras.js em contexto mínimo simulado. */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const code = readFileSync(join(root, 'js/mascaras.js'), 'utf8');
const context = {
  window: {},
  document: { readyState: 'complete', querySelectorAll: () => [], addEventListener: () => {} },
  CustomEvent: class { constructor(type, init) { this.type = type; Object.assign(this, init); } },
};
vm.createContext(context);
vm.runInContext(code, context);
const M = context.window.Mascara;
if (!M) { console.log('FAIL  window.Mascara não exposto'); process.exit(1); }

let failures = 0;
const t = (name, got, exp) => {
  const ok = got === exp;
  if (!ok) failures++;
  console.log(`${ok ? 'OK   ' : 'FAIL '} ${name}: ${JSON.stringify(got)}${ok ? '' : ` esperado ${JSON.stringify(exp)}`}`);
};

t('máscara CPF', M.value('12345678909', 'cpf'), '123.456.789-09');
t('máscara CNPJ', M.value('11222333000181', 'cnpj'), '11.222.333/0001-81');
t('cpfcnpj com 11 dígitos usa CPF', M.value('12345678909', 'cpfcnpj'), '123.456.789-09');
t('cpfcnpj com 12 dígitos vira CNPJ', M.value('112223330001', 'cpfcnpj'), '11.222.333/0001');
t('telefone com 10 dígitos', M.value('1132224444', 'telefone'), '(11) 3222-4444');
t('telefone com 11 dígitos', M.value('11987654321', 'telefone'), '(11) 98765-4321');
t('CEP trunca no nono dígito', M.value('123456789', 'cep'), '12345-678');
t('CPF válido conhecido', M.valida('cpf', '529.982.247-25'), true);
t('CPF repetido reprova', M.valida('cpf', '111.111.111-11'), false);
t('CNPJ válido conhecido', M.valida('cnpj', '11.222.333/0001-81'), true);
t('data válida', M.valida('data', '05/12/2026'), true);
t('data 99/99/9999 reprova', M.valida('data', '99/99/9999'), false);
t('31 de fevereiro reprova', M.valida('data', '31/02/2026'), false);
t('29 de fevereiro em ano bissexto passa', M.valida('data', '29/02/2028'), true);
t('29 de fevereiro fora de bissexto reprova', M.valida('data', '29/02/2026'), false);
t('hora 23:59 passa', M.valida('hora', '23:59'), true);
t('hora 24:00 reprova', M.valida('hora', '24:00'), false);
t('hora 99:99 reprova', M.valida('hora', '99:99'), false);

console.log(`\ncheck-mascaras: ${failures} falhas`);
process.exit(failures ? 1 : 0);
