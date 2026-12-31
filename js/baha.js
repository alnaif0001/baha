/* Baha only: up or down this month (home), and the way down on nazla.html */
(function(){
'use strict';
var d=document,$=function(i){return d.getElementById(i)},w=$('when');
if(w){var M=JSON.parse(w.dataset.months),bs=[].slice.call(w.querySelectorAll('[data-m]')),
 set=function(n){var m=M[n];$('u-d').textContent=m[0]+'°';$('u-n').textContent=m[1]+'°';$('u-t').textContent=m[2];$('u-v').textContent=m[4];$('u-w').textContent=m[5];w.dataset.v=m[3];bs.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===n))})};
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});set(new Date(Date.now()+108e5).getUTCMonth())}
var c=$('cut');
if(c){var D=JSON.parse(c.dataset.cut),r=$('cut-r'),car=c.querySelector('.car'),sky=c.querySelector('.sky'),li=[].slice.call(c.querySelectorAll('.belts li')),dt=[].slice.call(c.querySelectorAll('.bd')),A=[148,170,181],B=[122,176,232],Z=[240,178,86];
 c.classList.add('js');
 var at=function(x){var p=D.p,i=1;while(i<p.length-1&&p[i][0]>x)i++;var a=p[i-1],b=p[i],t=(a[0]-x)/((a[0]-b[0])||1);t=Math.max(0,Math.min(1,t));return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]},
 mix=function(a,b,t){return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join(',')+')'},
 go=function(){var v=+r.value/50,i=Math.min(D.b.length-2,Math.floor(v)),t=v-i,x=D.b[i][0]+(D.b[i+1][0]-D.b[i][0])*t,q=at(x),n=Math.round(v),h=Math.round(q[2]/10)*10;
  car.setAttribute('transform','translate('+q[0].toFixed(1)+' '+q[1].toFixed(1)+')');$('cut-m').textContent=h.toLocaleString('en-US');r.setAttribute('aria-valuetext',h+' متر');
  var k=Math.max(0,Math.min(1,(2400-q[2])/2250));sky.style.background=k<.5?mix(A,B,k*2):mix(B,Z,(k-.5)*2);
  li.forEach(function(e,j){e.classList.toggle('on',j===n)});dt.forEach(function(e,j){e.classList.toggle('on',j===n)})};
 r.addEventListener('input',go);dt.forEach(function(e,j){e.addEventListener('click',function(){r.value=j*50;go()})});go()}
})();
