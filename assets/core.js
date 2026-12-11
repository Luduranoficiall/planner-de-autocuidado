(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.AutocuidadoCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
var CAMPOS=["atividade", "area", "data", "horario", "minutos", "feita", "minutosReais", "nota"], NUMEROS=["minutos", "minutosReais"], MARCAS=["feita"];
function texto(v){return String(v==null?"":v).trim();}
function numero(v){var n=Number(String(v==null?"":v).replace(",","."));return Number.isFinite(n)?n:NaN;}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(texto(s)))return false;var p=texto(s).split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function contarLinhas(v){return texto(v).split(/\r?\n/).map(function(l){return l.trim();}).filter(Boolean).length;}
function inicioSemana(dataISO){var p=texto(dataISO).split("-").map(Number);var d=new Date(Date.UTC(p[0],p[1]-1,p[2]));var dia=d.getUTCDay();d.setUTCDate(d.getUTCDate()-(dia===0?6:dia-1));return d.toISOString().slice(0,10);}
function somarDias(dataISO,n){var p=dataISO.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function validar(r){var e=[];r=r||{};
 if(!texto(r.atividade))e.push("Escreva a atividade escolhida por você.");
 if(!dataValida(r.data))e.push("Informe uma data válida.");
 if(texto(r.minutos)!==""){var m=numero(r.minutos);if(!Number.isFinite(m)||m<1||m>1440)e.push("Os minutos reservados devem ficar entre 1 e 1440.");}
 if(texto(r.minutosReais)!==""){var x=numero(r.minutosReais);if(!Number.isFinite(x)||x<0||x>1440)e.push("Os minutos reais devem ficar entre 0 e 1440.");}
 return e;}
function normalizar(r){var o={id:texto(r&&r.id)};CAMPOS.forEach(function(c){if(MARCAS.indexOf(c)>=0)o[c]=!!(r&&r[c]);else if(NUMEROS.indexOf(c)>=0)o[c]=texto(r&&r[c])===""?"":numero(r[c]);else o[c]=texto(r&&r[c]);});return o;}
function resumo(rs,ref){rs=rs||[];var ini=inicioSemana(ref),fim=somarDias(ini,6),sem=rs.filter(function(r){return r.data>=ini&&r.data<=fim;});return {total:rs.length,semana:sem.length,feitasSemana:sem.filter(function(r){return r.feita;}).length,minutosSemana:sem.filter(function(r){return r.feita;}).reduce(function(s,r){return s+(numero(r.minutosReais)||0);},0)};}
function csvCampo(v){var s=typeof v==="boolean"?(v?"Sim":"Não"):String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function gerarCSV(rs){var colunas=["atividade", "area", "data", "horario", "minutos", "feita", "minutosReais", "nota"],linhas=[["Atividade", "Área", "Data", "Horário", "Minutos reservados", "Feita", "Minutos reais", "Nota"]];(rs||[]).forEach(function(r){linhas.push(colunas.map(function(c){return r[c];}));});return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");}
return {CAMPOS:CAMPOS,escapeHtml:escapeHtml,dataValida:dataValida,contarLinhas:contarLinhas,inicioSemana:inicioSemana,somarDias:somarDias,validar:validar,normalizar:normalizar,resumo:resumo,gerarCSV:gerarCSV};
});
