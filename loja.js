(function(){
"use strict";
var C=window.CATALOGO,CHAVE="bandeira-carrinho",mem=[];
function $(s,r){return (r||document).querySelector(s)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ler(){try{var v=JSON.parse(localStorage.getItem(CHAVE)||"[]");mem=Array.isArray(v)?v.filter(function(i){return i&&acha(i.id)}):[]}catch(e){}return mem}
function gravar(v){mem=v;try{localStorage.setItem(CHAVE,JSON.stringify(v))}catch(e){}conta()}
function acha(id){return C.produtos.filter(function(p){return p.id===id})[0]}
function reais(n){return n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
function preco(p){return typeof p.preco==="number"?reais(p.preco):"Preço no orçamento"}
function limpa(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function evento(a,b){try{window.goatcounter&&goatcounter.count({path:a,title:b,event:true})}catch(e){}}
function conta(){var n=mem.reduce(function(a,i){return a+i.qtd},0);document.querySelectorAll("[data-conta]").forEach(function(e){e.textContent=n;e.hidden=!n})}
function mudaQtd(v){return Math.max(1,Math.min(999,parseInt(v,10)||1))}
ler();conta();
window.addEventListener("pageshow",function(){ler();conta()});

function card(p){
  var a=el("article","card"),l=el("a","foto");l.href="produto.html?id="+p.id;
  var i=el("img");i.src=p.foto;i.alt=p.alt;i.width=800;i.height=1000;i.loading="lazy";l.append(i);
  if(p.selo)l.append(el("b","selo",p.selo));
  var h=el("h3"),t=el("a","",p.nome);t.href=l.href;h.append(t);
  var b=el("a","bt p","Personalizar");b.href=l.href;b.setAttribute("aria-label","Personalizar "+p.nome);
  a.append(l,h,el("p","preco"+(p.preco==null?" orc":""),preco(p)),b);return a}

document.querySelectorAll("[data-vitrine]").forEach(function(v){
  var k=v.dataset.vitrine;C.produtos.filter(function(p){return p.cat===k}).forEach(function(p){v.append(card(p))})});

/* Loja: categoria e busca */
var g=$("#grade");
if(g){
  var q=new URLSearchParams(location.search),c=q.get("c"),b=(q.get("q")||"").trim().slice(0,60),cat=Object.prototype.hasOwnProperty.call(C.categorias,c)?C.categorias[c]:null;
  var ps=C.produtos.filter(function(p){return !cat||p.cat===c}),ss=[];
  if(b){var ws=limpa(b).split(/\s+/).map(function(w){return w.length>4?w.replace(/s$/,""):w});
    var bate=function(t){t=limpa(t);return ws.every(function(w){return t.indexOf(w)>=0})};
    ps=C.produtos.filter(function(p){return bate(p.nome+" "+C.categorias[p.cat].nome+" "+p.alt)});
    ss=C.servicos.filter(function(s){return bate(s.nome+" "+s.busca)});
    document.querySelectorAll(".busca input").forEach(function(i){i.value=b})}
  $("#tit").textContent=b?"Busca: "+b:cat?cat.nome:"Todos os produtos";
  $("#sub").textContent=b?"":cat?cat.texto:"Escolha um modelo. A arte é feita para você.";
  document.title=$("#tit").textContent+" | Bandeira";
  document.querySelectorAll(".filtro a").forEach(function(a){if(!b&&(a.dataset.c||"")===(cat?c:""))a.setAttribute("aria-current","page")});
  ps.forEach(function(p){g.append(card(p))});
  if(ss.length){$("#servs").hidden=false;ss.forEach(function(s){var li=el("li"),a=el("a","",s.nome);a.href=s.link;li.append(a);$("#servs ul").append(li)})}
  if(!ps.length&&!ss.length){$("#nada").hidden=false;$("#nada a").href="https://wa.me/"+C.whatsapp+"?text="+encodeURIComponent("Olá, Giancarlos! Procurei no site e não achei: "+b)}
}

/* Produto */
var d=$("#produto");
if(d){
  var p=acha(new URLSearchParams(location.search).get("id"));
  if(!p){location.replace("loja.html")}
  else{
    var ct=C.categorias[p.cat],f=$("#compra");
    document.title=p.nome+" | Bandeira";
    var im=$("#p-foto");im.src=p.foto;im.alt=p.alt;
    var re=$("#p-real");re.src=p.real;re.alt="Foto real: "+p.nome;
    $("#p-cat").textContent=ct.nome;$("#p-cat").href="loja.html?c="+p.cat;
    $("#p-nome").textContent=p.nome;$("#p-preco").textContent=preco(p);$("#p-texto").textContent=ct.texto;
    $("#p-video").href="https://www.tiktok.com/@gianbandeira/video/"+p.video;
    $("#p-rot").textContent=ct.campo;
    f.addEventListener("submit",function(e){e.preventDefault();
      var v=ler().slice(),n=$("#p-item").value.trim(),q=mudaQtd($("#p-qtd").value);
      var ja=v.filter(function(i){return i.id===p.id&&i.nome===n})[0];
      if(ja)ja.qtd=mudaQtd(ja.qtd+q);else v.push({id:p.id,nome:n,qtd:q});
      gravar(v);evento("carrinho-"+p.id,"Adicionou: "+p.nome);
      $("#ok").hidden=false;$("#ok a").focus()});
    C.produtos.filter(function(x){return x.cat===p.cat&&x.id!==p.id}).slice(0,4).forEach(function(x){$("#outros").append(card(x))});
  }
}

/* Carrinho */
var s=$("#sacola");
if(s){
  var antigo={plaquinha:"plaquinhas",trofeu:"trofeus"}[new URLSearchParams(location.search).get("produto")];
  if(antigo&&!ler().length)location.replace("loja.html?c="+antigo);
  var pinta=function(){
    var v=ler();s.textContent="";$("#vazio").hidden=!!v.length;$("#ideia").required=!v.length;
    v.forEach(function(i,n){var p=acha(i.id),li=el("li"),im=el("img");im.src=p.foto;im.alt="";im.width=800;im.height=1000;
      var t=el("div"),q=el("input"),r=el("button","tira","Tirar");
      t.append(el("b","",p.nome),el("span","",C.categorias[p.cat].campo+": "+i.nome),el("span","",preco(p)));
      q.type="number";q.min=1;q.max=999;q.inputMode="numeric";q.value=i.qtd;q.setAttribute("aria-label","Quantidade de "+p.nome);
      q.addEventListener("change",function(){var w=ler().slice();w[n].qtd=q.value=mudaQtd(q.value);gravar(w);soma()});
      r.type="button";r.setAttribute("aria-label","Tirar "+p.nome);r.addEventListener("click",function(){var w=ler().slice();w.splice(n,1);gravar(w);pinta()});
      li.append(im,t,q,r);s.append(li)});soma()};
  var soma=function(){var v=ler(),tem=v.length&&v.every(function(i){return typeof acha(i.id).preco==="number"});
    $("#total").textContent=tem?"Total sem frete: "+reais(v.reduce(function(a,i){return a+i.qtd*acha(i.id).preco},0)):v.length?"O preço e o frete eu passo no WhatsApp.":""};
  pinta();window.addEventListener("pageshow",pinta);
  $("#pedido").addEventListener("submit",function(e){e.preventDefault();
    var v=ler(),l=["*Pedido pelo site*"];
    v.forEach(function(i){var p=acha(i.id);l.push("",i.qtd+"x "+p.nome,C.categorias[p.cat].campo+": "+i.nome);if(typeof p.preco==="number")l.push(preco(p)+" cada")});
    l.push("");var x=function(r,id){var t=$(id).value.trim();if(t)l.push(r+": "+t)};
    x("Ideia","#ideia");var dt=$("#data").value.split("-").reverse().join("/");if(dt)l.push("Para: "+dt);x("Nome","#cliente");x("CEP","#cep");
    evento("pedido-enviado","Pedido enviado pelo site");
    var u="https://wa.me/"+C.whatsapp+"?text="+encodeURIComponent(l.join("\n"));
    if(!window.open(u,"_blank"))location.href=u});
}

/* Cor do botão no toque: fica um instante para dar para ver no celular */
document.addEventListener("pointerdown",function(e){var b=e.target.closest&&e.target.closest(".bt,.nossa,.filtro a");if(!b)return;
  b.classList.add("toque");setTimeout(function(){b.classList.remove("toque")},450)});

/* Banner */
var bn=$(".banner");
if(bn){var tr=$(".trilho",bn),n=tr.children.length,pts=bn.querySelectorAll(".pontos button");
  var vai=function(i){tr.scrollTo({left:tr.clientWidth*((i+n)%n),behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};
  var atual=function(){return Math.round(tr.scrollLeft/tr.clientWidth)};
  var marca=function(){var a=atual();pts.forEach(function(b,i){b.setAttribute("aria-current",i===a)})};
  pts.forEach(function(b,i){b.addEventListener("click",function(){vai(i)})});
  $(".ant",bn).addEventListener("click",function(){vai(atual()-1)});$(".prox",bn).addEventListener("click",function(){vai(atual()+1)});
  tr.addEventListener("scroll",marca,{passive:true});marca()}
})();
