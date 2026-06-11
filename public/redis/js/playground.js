(function(){
  const $=s=>document.querySelector(s)
  let authToken=null
  const PRESETS={
    auth:{command:'AUTH',args:['sandbox-redis-demo']},
    ping:{command:'PING',args:[]},
    getSession:{command:'GET',args:['session:demo-1']},
    setKey:{command:'SET',args:['cache:test','hello']},
    hgetall:{command:'HGETALL',args:['user:1']},
    lrange:{command:'LRANGE',args:['queue:jobs',0,-1]},
    smembers:{command:'SMEMBERS',args:['tags:automation']},
    keys:{command:'KEYS',args:['*']},
    dbsize:{command:'DBSIZE',args:[]},
  }
  function renderPresets(){
    const el=$('[data-testid="preset-list"]')
    el.innerHTML=Object.entries(PRESETS).map(([k,p])=>
      `<button type="button" class="btn btn-secondary" data-preset="${k}">${p.command} ${p.args[0] || ''}</button>`
    ).join('')
    el.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',()=>{
      const p=PRESETS[b.dataset.preset]
      $('[data-testid="command-select"]').value=p.command
      $('[data-testid="args-input"]').value=JSON.stringify(p.args)
    }))
  }
  async function run(){
    const cmd=$('[data-testid="command-select"]').value
    let args=[]
    try{args=JSON.parse($('[data-testid="args-input"]').value||'[]')}catch{alert('Invalid args JSON');return}
    const headers={'Content-Type':'application/json'}
    if(authToken)headers['X-Redis-Auth']=authToken
    const t0=performance.now()
    const res=await fetch('/api/redis/run',{method:'POST',headers,body:JSON.stringify({command:cmd,args})})
    const data=await res.json()
    const ms=Math.round(performance.now()-t0)
    if(!res.ok){$('[data-testid="result-output"]').textContent=JSON.stringify(data,null,2);$('[data-testid="query-status"]').textContent='Error';return}
    if(cmd==='AUTH'&&data.result?.token){authToken=data.result.token;$('[data-testid="auth-token"]').textContent=authToken}
    $('[data-testid="result-output"]').textContent=JSON.stringify(data,null,2)
    $('[data-testid="query-status"]').textContent=`OK ${ms}ms`
  }
  async function loadMeta(){
    const m=await fetch('/api/redis/meta').then(r=>r.json())
    $('[data-testid="meta-bar"]').textContent=`In-memory Redis · ${m.commands.length} commands · password: sandbox-redis-demo · keys: ${m.stats.strings+m.stats.hashes+m.stats.lists+m.stats.sets}`
  }
  $('[data-testid="run-btn"]')?.addEventListener('click',run)
  $('[data-testid="reset-btn"]')?.addEventListener('click',async()=>{
    await fetch('/api/redis/reset',{method:'POST'})
    authToken=null;$('[data-testid="auth-token"]').textContent='(not authenticated)'
    loadMeta()
  })
  renderPresets();loadMeta()
})()
