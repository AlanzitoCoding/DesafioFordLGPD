// Louvado seja o Senhor

//class contato

let formArr = [];
let count = 0;

class Contato {
    constructor(nome, sobrenome, email, cpf, telefone, contato){
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
        this.cpf = cpf;
        this.telefone = telefone;
        this.contato = contato;
    }
}

function enableSubmit(){
    const checkbox = document.querySelector("#termosCondicoes");
    const button = document.querySelector(".forms-info button");
    
    if(checkbox.checked){
        button.disabled = false;
        button.classList.remove('disabled-button');
        return;
    }
    
    button.disabled = true;
    button.classList.add('disabled-button');
}

function Post(form) {
    let nome = document.getElementById("nomeid");
    let sobrenome = document.getElementById("sobrenomeid");
    let email = document.getElementById("emailid");
    let cpf = document.getElementById("nomeid");
    let telefone = document.getElementById("telefoneid");
    let contato = document.getElementById("contatoid");
    
    const data = new Contato(nome.value, sobrenome.value, email.value, cpf.value, telefone.value, contato.value);
    console.log(data);
    
    saveData(data, formArr);
    form.reset();
    return false;
}

function saveData(data, arr){
    if(data){
        for(let i = 0; i <= count; i++){
            if(!arr[i]){
                arr[i] = [data.nome, data.sobrenome, data.email, data.cpf, data.telefone, data.contato];
            }
        }
        count++;
        
        alert(`Obrigado sr(a) ${data.nome} os seus dados foram encaminhados com sucesso`);
    }
}

document.addEventListener("click", enableSubmit);