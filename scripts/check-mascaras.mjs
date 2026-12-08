#!/usr/bin/env node
/* check-mascaras.mjs: testa máscara, dígito verificador e faixa
   de data e hora de js/mascaras.js em contexto mínimo simulado. */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const code = readFileSync(join(root, 'js/mascaras.js'), 'utf8');
/* campo falso: o suficiente para exercitar o listener de blur */
const fieldClasses = new Set();
const field = {
  classList: {
    toggle: (c, on) => { if (on) fieldClasses.add(c); else fieldClasses.delete(c); },
    remove: (c) => fieldClasses.delete(c),
    contains: (c) => fieldClasses.has(c),
  },
};
const listeners = {};
const input = {
  attrs: { 'data-mask': 'cpf', 'data-validate': 'cpf' },
  value: '',
  selectionStart: 0,
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
  setAttribute(k, v) { this.attrs[k] = String(v); },
  removeAttribute(k) { delete this.attrs[k]; },
  addEventListener(t, f) { (listeners[t] = listeners[t] || []).push(f); },
  closest(sel) { return sel === '.field' ? field : null; },
  setSelectionRange() {},
  dispatchEvent() {},
};

const context = {
  window: {},
  document: { readyState: 'complete', querySelectorAll: () => [input], addEventListener: () => {} },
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
t('máscara CNPJ alfanumérico em minúsculas', M.value('12abc34501de35', 'cnpj'), '12.ABC.345/01DE-35');
t('máscara cpfcnpj com letra usa formato CNPJ', M.value('12ABC34501DE35', 'cpfcnpj'), '12.ABC.345/01DE-35');
t('CNPJ alfanumérico válido', M.valida('cnpj', '12.ABC.345/01DE-35'), true);
t('cpfcnpj alfanumérico válido', M.valida('cpfcnpj', '12.ABC.345/01DE-35'), true);
t('CNPJ alfanumérico com DV trocado reprova', M.valida('cnpj', '12.ABC.345/01DE-36'), false);
t('CNPJ com letra no DV reprova', M.valida('cnpj', '12.ABC.345/01DE-3A'), false);
t('CNPJ alfanumérico repetido reprova', M.valida('cnpj', 'AAAAAAAAAAAAAA'), false);
t('data válida', M.valida('data', '05/12/2026'), true);
t('data 99/99/9999 reprova', M.valida('data', '99/99/9999'), false);
t('31 de fevereiro reprova', M.valida('data', '31/02/2026'), false);
t('29 de fevereiro em ano bissexto passa', M.valida('data', '29/02/2028'), true);
t('29 de fevereiro fora de bissexto reprova', M.valida('data', '29/02/2026'), false);
t('hora 23:59 passa', M.valida('hora', '23:59'), true);
t('hora 24:00 reprova', M.valida('hora', '24:00'), false);
t('hora 99:99 reprova', M.valida('hora', '99:99'), false);
t('CEP com oito dígitos passa', M.valida('cep', '01310-100'), true);
t('CEP incompleto reprova', M.valida('cep', '01310-10'), false);
t('CEP repetido reprova', M.valida('cep', '00000000'), false);
t('telefone com 10 dígitos passa', M.valida('telefone', '(11) 3222-4444'), true);
t('telefone com 11 dígitos passa', M.valida('telefone', '(11) 98765-4321'), true);
t('telefone incompleto reprova', M.valida('telefone', '(11) 3222-444'), false);
t('telefone com DDD inválido reprova', M.valida('telefone', '(01) 3222-4444'), false);
t('telefone repetido reprova', M.valida('telefone', '99999999999'), false);

/* ---------- blur: erro marcado e erro desfeito ao esvaziar ---------- */
const blur = (listeners.blur || [])[0];
if (!blur) { failures++; console.log('FAIL  listener de blur não registrado'); }
else {
  input.value = '123';
  blur();
  t('blur inválido marca aria-invalid', input.getAttribute('aria-invalid'), 'true');
  t('blur inválido marca .field--error', fieldClasses.has('field--error'), true);
  input.value = '';
  blur();
  t('esvaziar remove aria-invalid', input.getAttribute('aria-invalid'), null);
  t('esvaziar remove .field--error', fieldClasses.has('field--error'), false);
}

console.log(`\ncheck-mascaras: ${failures} falhas`);
process.exit(failures ? 1 : 0);
