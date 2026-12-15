(function(){
  var text=document.getElementById('text');
  if(text){
    var ps=text.getElementsByTagName('p');
    var size=parseFloat(getComputedStyle(ps[0]).fontSize)/16;
    function set(v){size=Math.min(2.8,Math.max(1.2,v));
      for(var i=0;i<ps.length;i++)ps[i].style.fontSize=size+'rem';}
    var p=document.getElementById('plus'),m=document.getElementById('minus');
    if(p)p.onclick=function(){set(size+0.15)};
    if(m)m.onclick=function(){set(size-0.15)};
  }
  var q=document.getElementById('q');
  if(q){
    var items=document.querySelectorAll('#surahs li'),none=document.getElementById('none');
    var norm=function(s){return s.toLowerCase().replace(/[\u064B-\u065F\u0670]/g,'').replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/\u0629/g,'\u0647').replace(/\u0649/g,'\u064A').replace(/[-'\u2019 ]/g,'');};
    q.addEventListener('input',function(){
      var v=norm(q.value.trim()),shown=0;
      items.forEach(function(li){var ok=!v||norm(li.getAttribute('data-s')).indexOf(v)>-1;li.hidden=!ok;if(ok)shown++;});
      if(none)none.hidden=shown>0;
    });
  }
})();
