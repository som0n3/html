const cres= document.getElementById('m');
const written= document.getElementById('type');
const sun= document.getElementById('s');
const num= document.getElementById('items');
const bord= document.getElementById('bord');
cres.addEventListener('click', () =>{
    cres.style.display='none';
    sun.style.display='block';
    document.body.style.backgroundColor='rgb(19, 19, 19)';
})

sun.addEventListener('click', () =>{
    cres.style.display='block';
    sun.style.display='none';
    document.body.style.backgroundColor='rgb(255, 255, 255)';
})
function Add(){ if (written.value.trim() !== ""){ const d1v1= document.createElement('div'); d1v1.className='d1v'; const box=document.createElement('input'); box.type='checkbox'; box.className="check"; const span= document.createElement('span'); span.className='task'; span.textContent = written.value; d1v1.appendChild(box); d1v1.appendChild(span); bord.appendChild(d1v1); written.value = ""; num.textContent = parseInt(num.textContent) + 1; } }
function sit(Exp){
    const tasks= document.querySelectorAll('.d1v');
    tasks.forEach(task=>{
        const checked= task.querySelector('.check').checked;
        if (Exp=== 'done'){
            task.style.display= checked? 'flex':'none';
        }else if(Exp=== 'not'){
             task.style.display = checked? 'none':'flex';
        }else if(Exp === 'all'){
            task.style.display= checked? 'flex':'flex';
        }else if (Exp === 'clear'){
            if(checked){
            task.remove();
             num.textContent = parseInt(num.textContent) - 1;
            }
        }
        })
}

     