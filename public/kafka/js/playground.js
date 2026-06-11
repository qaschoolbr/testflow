(function(){
  const $=s=>document.querySelector(s)
  async function loadMeta(){
    const m=await fetch('/api/kafka/meta').then(r=>r.json())
    $('[data-testid="meta-bar"]').textContent=m.topics.map(t=>`${t.name}(${t.messageCount})`).join(' · ')
    const sel=$('[data-testid="topic-select"]')
    sel.innerHTML=m.topics.map(t=>`<option value="${t.name}">${t.name} — ${t.description}</option>`).join('')
  }
  async function produce(){
    const topic=$('[data-testid="topic-select"]').value
    const key=$('[data-testid="key-input"]').value
    let value
    try{value=JSON.parse($('[data-testid="value-input"]').value)}catch{alert('Invalid JSON value');return}
    const res=await fetch('/api/kafka/produce',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topic,key,value})})
    const data=await res.json()
    $('[data-testid="produce-output"]').textContent=JSON.stringify(data,null,2)
    loadMeta();consume()
  }
  async function consume(){
    const topic=$('[data-testid="topic-select"]').value
    const groupId=$('[data-testid="group-input"]').value
    const params=new URLSearchParams({topic,limit:20})
    if(groupId)params.set('groupId',groupId)
    const res=await fetch('/api/kafka/consume?'+params)
    $('[data-testid="consume-output"]').textContent=JSON.stringify(await res.json(),null,2)
  }
  $('[data-testid="produce-btn"]')?.addEventListener('click',produce)
  $('[data-testid="consume-btn"]')?.addEventListener('click',consume)
  $('[data-testid="reset-btn"]')?.addEventListener('click',async()=>{await fetch('/api/kafka/reset',{method:'POST'});loadMeta();consume()})
  loadMeta().then(consume)
})()
