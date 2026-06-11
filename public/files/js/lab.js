(function(){
  const $=s=>document.querySelector(s)
  async function loadFiles(){
    const data=await fetch('/api/files/list').then(r=>r.json())
    const ul=$('[data-testid="files-list"]')
    if(!data.files.length){ul.innerHTML='<li>No files yet</li>';return}
    ul.innerHTML=data.files.map(f=>`<li data-testid="file-row-${f.id}">
      <span>${f.originalName} <small style="color:#78716c">(${f.size}b)</small></span>
      <span><a href="/api/files/${f.id}/download" data-testid="download-${f.id}">Download</a>
      ${f.seeded?'':' · <button type="button" class="btn btn-secondary" style="padding:.15rem .4rem;font-size:.7rem" data-delete="${f.id}">Delete</button>'}
      </span></li>`).join('')
    ul.querySelectorAll('[data-delete]').forEach(b=>b.addEventListener('click',async()=>{
      await fetch('/api/files/'+b.dataset.delete,{method:'DELETE'})
      loadFiles()
    }))
  }
  async function upload(file){
    const fd=new FormData();fd.append('file',file)
    const t0=performance.now()
    const res=await fetch('/api/files/upload',{method:'POST',body:fd})
    const data=await res.json()
    $('[data-testid="upload-output"]').textContent=JSON.stringify({status:res.status,ms:Math.round(performance.now()-t0),...data},null,2)
    loadFiles()
  }
  const drop=$('[data-testid="dropzone"]')
  const input=$('[data-testid="file-input"]')
  drop?.addEventListener('click',()=>input.click())
  drop?.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('dragover')})
  drop?.addEventListener('dragleave',()=>drop.classList.remove('dragover'))
  drop?.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('dragover');if(e.dataTransfer.files[0])upload(e.dataTransfer.files[0])})
  input?.addEventListener('change',()=>{if(input.files[0])upload(input.files[0])})
  $('[data-testid="reset-btn"]')?.addEventListener('click',async()=>{await fetch('/api/files/reset',{method:'POST'});loadFiles()})
  loadFiles()
})()
