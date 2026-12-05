/* ============================================================
   SCAGLIONI · mascaras.js · v2.3.0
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
   data e hora conferem faixa: dia real no mês, hora de 00 a 23.

   Ao perder o foco, o campo válido dispara "mascara:valid" e o
   inválido dispara "mascara:invalid", ambos no próprio input.
   O campo inválido recebe aria-invalid="true" e a classe
   .field--error no ancestral .field. init() é idempotente.
   ============================================================ */
(function () {
  'use strict';

  var MAX = { cpf: 11, cnpj: 14, cpfcnpj: 14, telefone: 11, data: 8, hora: 4, cep: 8 };

  function digits(v) { return (v || '').replace(/\D+/g, ''); }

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
    var d = digits(value).slice(0, MAX[kind] || 20);
    switch (kind) {
      case 'cpf': return fmtCPF(d);
      case 'cnpj': return fmtCNPJ(d);
      case 'cpfcnpj': return d.length > 11 ? fmtCNPJ(d) : fmtCPF(d);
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
    if (d.length !== 14 || /^(\d)\1{13}$/.test(d)) return false;
    var w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    var w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    var i, s = 0, n;
    for (i = 0; i < 12; i++) s += parseInt(d.charAt(i), 10) * w1[i];
    n = s % 11;
    n = n < 2 ? 0 : 11 - n;
    if (n !== parseInt(d.charAt(12), 10)) return false;
    s = 0;
    for (i = 0; i < 13; i++) s += parseInt(d.charAt(i), 10) * w2[i];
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

  function validaHora(d) {
    if (d.length !== 4) return false;
    var hh = parseInt(d.slice(0, 2), 10);
    var mm = parseInt(d.slice(2, 4), 10);
    return hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59;
  }

  function valida(kind, value) {
    var d = digits(value);
    if (kind === 'cpf') return validaCPF(d);
    if (kind === 'cnpj') return validaCNPJ(d);
    if (kind === 'cpfcnpj') return d.length > 11 ? validaCNPJ(d) : validaCPF(d);
    if (kind === 'data') return validaData(d);
    if (kind === 'hora') return validaHora(d);
    return true;
  }

  /* ---------- aplicação ---------- */
  function formatCaret(el, kind) {
    var antes = el.value;
    var caret = el.selectionStart;
    var digitosAntes = digits(antes.slice(0, caret)).length;

    var novo = mask(antes, kind);
    if (novo === antes) return;
    el.value = novo;

    /* recoloca o cursor depois do mesmo número de dígitos */
    var pos = 0, contados = 0;
    while (pos < novo.length && contados < digitosAntes) {
      if (/\d/.test(novo.charAt(pos))) contados++;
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
      var d = digits(el.value);
      if (!check || d.length === 0) return;
      var ok = valida(check, el.value);
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      var field = el.closest('.field');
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
  window.Mascara = { value: mask, digits: digits, valida: valida, init: init };
})();
