/* ============================================================
   SCAGLIONI · mascaras.js
   Máscara e dígito verificador de campo brasileiro, sem dependência.

   Uso:
     <input class="field__input field__input--mono" data-mask="cpf">
     <input data-mask="cnpj">        <input data-mask="cpfcnpj">
     <input data-mask="telefone">    <input data-mask="data">
     <input data-mask="hora">        <input data-mask="cep">

   Validação ao sair do campo (opcional):
     <input data-mask="cpf" data-validate="cpf">
     <input data-mask="data" data-validate="data">
     <input data-mask="hora" data-validate="hora">
     <input data-mask="cep" data-validate="cep">
     <input data-mask="telefone" data-validate="telefone">
   data e hora conferem faixa: dia real no mês, hora de 00 a 23.
   cep confere oito dígitos e telefone confere 10 ou 11 com DDD a partir
   de 11. Os dois reprovam sequência de dígito repetido.
   Apagar o campo desfaz a marca de erro: aria-invalid sai e
   .field--error é removida, sem evento.

   CNPJ aceita o formato numérico e o alfanumérico da IN RFB 2.229/2024:
   12 primeiras posições com dígito ou letra maiúscula, os 2 verificadores
   numéricos. Minúscula digitada vira maiúscula. O campo pede teclado
   comum, não numérico: inputmode="text".
   cpfcnpj troca para o formato CNPJ ao receber letra ou passar de 11.

   Ao perder o foco, o campo válido dispara "mascara:valid" e o
   inválido dispara "mascara:invalid", ambos no próprio input.
   O campo inválido recebe aria-invalid="true" e a classe
   .field--error no ancestral .field. init() é idempotente.
   ============================================================ */
(function () {
  'use strict';

  var MAX = { cpf: 11, cnpj: 14, cpfcnpj: 14, telefone: 11, data: 8, hora: 4, cep: 8 };

  function digits(v) { return (v || '').replace(/\D+/g, ''); }

  /* CNPJ: 12 primeiras posições alfanuméricas, 2 verificadores numéricos.
     Normaliza para maiúsculas e descarta o resto. */
  function alnum(v) { return (v || '').toUpperCase().replace(/[^0-9A-Z]+/g, ''); }

  function isAlnumKind(kind) { return kind === 'cnpj' || kind === 'cpfcnpj'; }

  function kept(value, kind) {
    return isAlnumKind(kind) ? alnum(value) : digits(value);
  }

  function isKeptChar(ch, kind) {
    return isAlnumKind(kind) ? /[0-9A-Z]/.test(ch) : /\d/.test(ch);
  }

  function fmtCPF(d) {
    if (d.length <= 3) return d;
    if (d.length <= 6) return d.slice(0, 3) + '.' + d.slice(3);
    if (d.length <= 9) return d.slice(0, 3) + '.' + d.slice(3, 6) + '.' + d.slice(6);
    return d.slice(0, 3) + '.' + d.slice(3, 6) + '.' + d.slice(6, 9) + '-' + d.slice(9, 11);
  }

  function fmtCNPJ(d) {
    if (d.length <= 2) return d;
    if (d.length <= 5) return d.slice(0, 2) + '.' + d.slice(2);
    if (d.length <= 8) return d.slice(0, 2) + '.' + d.slice(2, 5) + '.' + d.slice(5);
    if (d.length <= 12) return d.slice(0, 2) + '.' + d.slice(2, 5) + '.' + d.slice(5, 8) + '/' + d.slice(8);
    return d.slice(0, 2) + '.' + d.slice(2, 5) + '.' + d.slice(5, 8) + '/' + d.slice(8, 12) + '-' + d.slice(12, 14);
  }

  function fmtTelefone(d) {
    if (d.length === 0) return '';
    if (d.length <= 2) return '(' + d;
    if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7, 11);
  }

  function fmtData(d) {
    if (d.length <= 2) return d;
    if (d.length <= 4) return d.slice(0, 2) + '/' + d.slice(2);
    return d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4, 8);
  }

  function fmtHora(d) {
    if (d.length <= 2) return d;
    return d.slice(0, 2) + ':' + d.slice(2, 4);
  }

  function fmtCEP(d) {
    if (d.length <= 5) return d;
    return d.slice(0, 5) + '-' + d.slice(5, 8);
  }

  function mask(value, kind) {
    var d = kept(value, kind).slice(0, MAX[kind] || 20);
    switch (kind) {
      case 'cpf': return fmtCPF(d);
      case 'cnpj': return fmtCNPJ(d);
      case 'cpfcnpj': return (/[A-Z]/.test(d) || d.length > 11) ? fmtCNPJ(d) : fmtCPF(d);
      case 'telefone': return fmtTelefone(d);
      case 'data': return fmtData(d);
      case 'hora': return fmtHora(d);
      case 'cep': return fmtCEP(d);
      default: return value;
    }
  }

  /* ---------- dígito verificador ---------- */
  function validaCPF(d) {
    if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
    var n, s = 0, i;
    for (i = 0; i < 9; i++) s += parseInt(d.charAt(i), 10) * (10 - i);
    n = (s * 10) % 11;
    if (n === 10) n = 0;
    if (n !== parseInt(d.charAt(9), 10)) return false;
    s = 0;
    for (i = 0; i < 10; i++) s += parseInt(d.charAt(i), 10) * (11 - i);
    n = (s * 10) % 11;
    if (n === 10) n = 0;
    return n === parseInt(d.charAt(10), 10);
  }

  function validaCNPJ(d) {
    /* d já normalizado por alnum(). Estrutura: 12 alfanuméricos, 2 dígitos. */
    if (d.length !== 14 || !/^[0-9A-Z]{12}[0-9]{2}$/.test(d) || /^(.)\1{13}$/.test(d)) return false;
    var w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    var w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    var i, s = 0, n;
    /* valor do caractere: código ASCII menos 48. Dígito vale ele mesmo,
       letra A vale 17, Z vale 42. Para CNPJ numérico o valor é o dígito,
       então a fórmula antiga continua valendo sem caso especial. */
    for (i = 0; i < 12; i++) s += (d.charCodeAt(i) - 48) * w1[i];
    n = s % 11;
    n = n < 2 ? 0 : 11 - n;
    if (n !== parseInt(d.charAt(12), 10)) return false;
    s = 0;
    for (i = 0; i < 13; i++) {
      var v = i < 12 ? d.charCodeAt(i) - 48 : parseInt(d.charAt(i), 10);
      s += v * w2[i];
    }
    n = s % 11;
    n = n < 2 ? 0 : 11 - n;
    return n === parseInt(d.charAt(13), 10);
  }

  function validaData(d) {
    if (d.length !== 8) return false;
    var dia = parseInt(d.slice(0, 2), 10);
    var mes = parseInt(d.slice(2, 4), 10);
    var ano = parseInt(d.slice(4, 8), 10);
    if (ano < 1 || mes < 1 || mes > 12 || dia < 1) return false;
    var bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
    var diasNoMes = [31, bissexto ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return dia <= diasNoMes[mes - 1];
  }

  function validaCEP(d) {
    if (d.length !== 8) return false;
    return !/^(\d)\1{7}$/.test(d);
  }

  function validaTelefone(d) {
    if (d.length !== 10 && d.length !== 11) return false;
    if (/^(\d)\1+$/.test(d)) return false;
    return parseInt(d.slice(0, 2), 10) >= 11;
  }

  function validaHora(d) {
    if (d.length !== 4) return false;
    var hh = parseInt(d.slice(0, 2), 10);
    var mm = parseInt(d.slice(2, 4), 10);
    return hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59;
  }

  function valida(kind, value) {
    if (kind === 'cnpj') return validaCNPJ(alnum(value));
    if (kind === 'cpfcnpj') {
      var a = alnum(value);
      return (/[A-Z]/.test(a) || a.length > 11) ? validaCNPJ(a) : validaCPF(digits(value));
    }
    var d = digits(value);
    if (kind === 'cpf') return validaCPF(d);
    if (kind === 'data') return validaData(d);
    if (kind === 'hora') return validaHora(d);
    if (kind === 'cep') return validaCEP(d);
    if (kind === 'telefone') return validaTelefone(d);
    return true;
  }

  /* ---------- aplicação ---------- */
  function formatCaret(el, kind) {
    var antes = el.value;
    var caret = el.selectionStart;
    var digitosAntes = kept(antes.slice(0, caret), kind).length;

    var novo = mask(antes, kind);
    if (novo === antes) return;
    el.value = novo;

    /* recoloca o cursor depois do mesmo número de caracteres mantidos */
    var pos = 0, contados = 0;
    while (pos < novo.length && contados < digitosAntes) {
      if (isKeptChar(novo.charAt(pos), kind)) contados++;
      pos++;
    }
    try { el.setSelectionRange(pos, pos); } catch (e) { /* campo sem seleção */ }
  }

  var bound = (typeof WeakSet !== 'undefined') ? new WeakSet() : null;

  function apply(el) {
    var kind = el.getAttribute('data-mask');
    if (!kind) return;
    if (bound) {
      if (bound.has(el)) return;
      bound.add(el);
    }

    el.addEventListener('input', function () { formatCaret(el, kind); });

    el.addEventListener('blur', function () {
      var check = el.getAttribute('data-validate');
      var d = isAlnumKind(check) ? alnum(el.value) : digits(el.value);
      if (!check) return;
      var field = el.closest('.field');
      if (d.length === 0) {
        /* campo apagado desfaz o erro: a marca não pode ficar presa */
        el.removeAttribute('aria-invalid');
        if (field) field.classList.remove('field--error');
        return;
      }
      var ok = valida(check, el.value);
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (field) field.classList.toggle('field--error', !ok);
      el.dispatchEvent(new CustomEvent(ok ? 'mascara:valid' : 'mascara:invalid', { bubbles: true, detail: { valid: ok } }));
    });
  }

  function init(root) {
    (root || document).querySelectorAll('[data-mask]').forEach(apply);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { init(); });
  } else {
    init();
  }

  /* exposto para teste e para máscara programática */
  window.Mascara = { value: mask, digits: digits, alnum: alnum, valida: valida, init: init };
})();
