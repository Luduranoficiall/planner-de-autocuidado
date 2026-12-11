"use strict";
const assert=require("assert");const C=require("../assets/core.js");let n=0;
function t(nome,fn){fn();n++;console.log("ok "+n+" : "+nome);}
t("escape de HTML",()=>assert.strictEqual(C.escapeHtml('<img src=x onerror="a">'),"&lt;img src=x onerror=&quot;a&quot;&gt;"));
t("data real",()=>{assert.strictEqual(C.dataValida("2026-02-29"),false);assert.strictEqual(C.dataValida("2026-12-10"),true);assert.strictEqual(C.dataValida("10/12/2026"),false);});
t("segunda feira da semana",()=>{assert.strictEqual(C.inicioSemana("2026-12-13"),"2026-12-07");assert.strictEqual(C.inicioSemana("2026-12-07"),"2026-12-07");});
t("normaliza e apara texto",()=>{const r=C.normalizar({id:" 1 ",atividade:"  x  "});assert.strictEqual(r.id,"1");});
t("CSV seguro contra fórmula",()=>{const reg={};C.CAMPOS.forEach(c=>reg[c]="");reg[C.CAMPOS[0]]="=2+2";const csv=C.gerarCSV([reg]);assert.ok(csv.startsWith("\ufeff"));assert.ok(csv.includes("'=2+2"));});
t("CSV vazio só tem cabeçalho",()=>assert.strictEqual(C.gerarCSV([]).split("\r\n").length,1));
t("registro vazio não passa",()=>assert.ok(C.validar({}).length));

t("atividade válida",()=>assert.deepStrictEqual(C.validar({atividade:"Ler",data:"2026-12-10",minutos:"30"}),[]));
t("sem atividade falha",()=>assert.ok(C.validar({data:"2026-12-10"}).length));
t("minutos absurdos falham",()=>assert.ok(C.validar({atividade:"Ler",data:"2026-12-10",minutos:"5000"}).length));
t("resumo da semana",()=>assert.deepStrictEqual(C.resumo([{data:"2026-12-10",feita:true,minutosReais:30},{data:"2026-12-11",feita:false,minutosReais:0},{data:"2026-11-01",feita:true,minutosReais:60}],"2026-12-10"),{total:3,semana:2,feitasSemana:1,minutosSemana:30}));
console.log(n+"/"+n+" testes passaram.");
