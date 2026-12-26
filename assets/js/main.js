(function(){
  var D=window.RESUME,C=D.common,$=function(id){return document.getElementById(id)};
  var chips=function(a){return a.map(function(x){return '<span class="chip">'+x+'</span>'}).join('')};
  var nav=(navigator.language||'').indexOf('ko')===0?'ko':'ja';
  var lang=nav;
  try{var s=localStorage.getItem('resumeLang');if(s&&D[s])lang=s}catch(e){}
  var q=new URLSearchParams(location.search).get('lang');if(q&&D[q])lang=q;

  function render(){
    var d=D[lang],u=d.ui;
    document.documentElement.lang=lang;document.title=d.title;
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===lang)});
    $('hd').innerHTML='<h1>'+C.name+'</h1><div class="role">'+d.role+'</div><p>'+d.summary+'</p><div class="links"><a href="'+C.github+'">GitHub</a>'+d.badges.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>';
    $('pr').innerHTML='<h2>'+u.pr+'</h2><p>'+d.pr+'</p>';
    $('sk').innerHTML='<h2>'+u.sk+'</h2><div><b>'+u.focusL+'</b>'+d.focus+'</div>'+C.skills.map(function(a,i){return '<div><b>'+u.skl[i]+'</b>'+chips(a)+'</div>'}).join('')+'<div><b>'+u.langL+'</b>'+chips(d.langs)+'</div>';
    $('jobs').innerHTML='<h2>'+u.jobs+'</h2>'+C.jobs.map(function(c,i){
      var j=d.jobs[i];
      var meta=[c.s+' – '+(c.e||u.now),c.role,u.team.replace('{n}',c.team),j.ph].filter(Boolean).join(' ・ ');
      return '<div class="item"><h3>'+j.t+'</h3><div class="meta">'+meta+'</div>'+chips(c.tech)+'<ul>'+j.b.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+(j.l?'<div class="learn">'+j.l+'</div>':'')+'</div>';
    }).join('');
    $('edu').innerHTML='<h2>'+u.edu+'</h2><div class="two"><div><b>'+u.eduL+'</b><br>'+d.edu+'</div><div><b>'+u.certL+'</b><br>'+d.cert+'</div></div>';
    $('ft').textContent=u.foot;
  }
  document.querySelectorAll('.lang button').forEach(function(b){
    b.addEventListener('click',function(){
      lang=b.dataset.l;
      try{localStorage.setItem('resumeLang',lang)}catch(e){}
      render();
    });
  });
  render();
})();
