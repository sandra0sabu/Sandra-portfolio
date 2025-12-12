(function(){
function toggle(navId,btnId){
var nav = document.getElementById(navId);
var btn = document.getElementById(btnId);
if(!btn || !nav) return;
btn.addEventListener('click', function(){ nav.classList.toggle('show'); });
}
toggle('site-nav','nav-toggle');
toggle('site-nav-2','nav-toggle-2');
toggle('site-nav-3','nav-toggle-3');
toggle('site-nav-4','nav-toggle-4');
toggle('site-nav-5','nav-toggle-5');
})();