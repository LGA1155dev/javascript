  function contar(){
    let ini = document.getElementById('txti')
    let fim = document.getElementById('txtf')
    let passo = document.getElementById('txtp')
    let resp = document.getElementById('resp')

if (ini.value.length == 0 || fim.value.length == 0 || passo.value.length == 0) {
    window.alert('`[ERRO]`Faltam dados!')
    resp.innerHTML = `Impossivel contar`
} else {
    resp.innerHTML = `Contando...`
    let i = Number(ini.value)
    let f = Number(fim.value)
    let p = Number(passo.value)
    if (p <= 0){
        window.alert('Passo invalido')
        p = 1
    }
    if (i < f) {

    for(let c = i; c <= f; c += p){
        resp.innerHTML += `${c}  \u{1F449}`
    }
    resp.innerHTML +=  `\u{1F3C1}`
    } else{
        for(let c = i ; c >= f; c -= p){
            resp.innerHTML += `${c} \u{1F449}`
        }
    }
    resp.innerHTML += ` \u{1F3C1}`
} 

  }

  