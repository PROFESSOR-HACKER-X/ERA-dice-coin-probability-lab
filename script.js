const $=id=>document.getElementById(id);let counts=[],trials=0,sum=0;const faces=['⚀','⚁','⚂','⚃','⚄','⚅'];
function outcomes(){return $('type').value==='coin'?['Heads','Tails']:Array.from({length:+$('sides').value},(_,i)=>String(i+1))}
function reset(){counts=outcomes().map(()=>0);trials=0;sum=0;render()}
function render(){let labels=outcomes(),max=Math.max(...counts,1);$('bars').innerHTML=labels.map((l,i)=>'<div class="barrow"><span>'+l+'</span><div class="track"><div class="fill" style="width:'+(counts[i]/max*100)+'%"></div></div><b>'+counts[i]+' ('+(trials?Math.round(counts[i]/trials*100):0)+'%)</b></div>').join('');
$('trials').textContent=trials;$('mean').textContent=trials&&$('type').value==='dice'?(sum/trials).toFixed(2):'—';$('expected').textContent=$('type').value==='dice'?((+$('sides').value+1)/2).toFixed(2):'50%'}
function roll(n){let last=0;for(let i=0;i<n;i++){let v=$('type').value==='coin'?Math.floor(Math.random()*2):Math.floor(Math.random()*+$('sides').value);counts[v]++;trials++;sum+=v+1;last=v}
$('face').textContent=$('type').value==='coin'?(last?'T':'H'):(+$('sides').value===6?faces[last]:last+1);$('face').classList.remove('pop');void $('face').offsetWidth;$('face').classList.add('pop');render()}
document.querySelectorAll('[data-roll]').forEach(b=>b.onclick=()=>roll(+b.dataset.roll));$('clear').onclick=reset;$('type').onchange=reset;$('sides').onchange=reset;reset();
