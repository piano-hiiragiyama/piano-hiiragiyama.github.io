document.querySelectorAll('[data-yt]').forEach(function(a){
  a.addEventListener('click',function(e){
    if(!/github\.io$|pages\.dev$/.test(location.hostname))return; // 公開前はYouTubeを開く
    e.preventDefault();
    var d=document.createElement('div');d.className='media';
    d.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+a.dataset.yt+'?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="発表会の動画"></iframe>';
    a.replaceWith(d);
  });
});
var f=document.getElementById('form');
if(f)f.addEventListener('submit',function(e){
  e.preventDefault();
  var v=function(n){return f.elements[n].value};
  location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('ホームページからのお問い合わせ')+
    '&body='+encodeURIComponent('お名前：'+v('name')+'\nメールアドレス：'+v('email')+'\n電話番号：'+v('tel')+'\n\n'+v('message'));
});
