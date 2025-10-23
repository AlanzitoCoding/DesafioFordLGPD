// Louvado seja o Senhor

//car
let carArr = [];
let count = 0;

class Car{
    constructor(nome, preco, alturaCacamba, alturaVeiculo, alturaSolo, capacidadeCarga, motor, potencia, volumeCacamba, roda, image){
       this.nome = nome;
       this.preco = preco;
       this.alturaCacamba = alturaCacamba;
       this.alturaVeiculo = alturaVeiculo;
       this.alturaSolo = alturaSolo;
       this.capacidadeCarga = capacidadeCarga;
       this.motor = motor;
       this.potencia = potencia;
       this.volumeCacamba = volumeCacamba;
       this.roda = roda;
       this.image = image;
    }
} 

// search on array if exist carClass returning 1 if not return -1
function GetCarArrPosition(arr, carClass){
    for(let i = 0; i < arr.length; i++){
        if(arr[i].nome  === carClass.nome)
            return i;
    }
    return -1;
}

function SetCarToCompare(el, carClass){
    const index = GetCarArrPosition(carArr, carClass);
    
    if(carClass instanceof Car){       
        checkMarked(el);
        if(el.checked){
            if(carArr[0]){
                carArr[1] = carClass;
            }
            else{
                carArr[0] = carClass;
            } 
        } 
        else if(count < 2){
            carArr.splice(index, 1);
        } 
        else if(count == 2){
            return;
        }
    } else {
        throw "You need set a Car Class";
    }
}

function ShowCompare(){
    if(carArr.length < 2) {
        alert("Precisa marcar 2 carros para apresentar a comparação");
        return;
    }

    UpdateCompareTable();
    document.getElementById("compare").style.display = "block";
}

function HideCompare(){
    document.getElementById("compare").style.display = "none"; 
}

function UpdateCompareTable(){
    const carInfo1 = carArr[0];
    const carInfo2 = carArr[1];
    const infoArray = ['nome', 'alturaCacamba', 'alturaVeiculo', 'alturaSolo', 'capacidadeCarga', 'motor', 'potencia', 'volumeCacamba', 'roda', 'preco'];

    
    const carImg1 = document.getElementById(`compare_image_0`);
    const carImg2 = document.getElementById(`compare_image_1`);
    
    carImg1.innerHTML = `<img src="${carInfo1.image}" width=150>`;
    carImg2.innerHTML = `<img src="${carInfo2.image}" width=150>`;
    
    for(let i = 0; i < 10; i++){
        const info = infoArray[i];
        const tableData1 = document.getElementById(`compare_${info}_0`); 
        const tableData2 = document.getElementById(`compare_${info}_1`); 

        tableData1.innerHTML = carInfo1[info];
        tableData2.innerHTML = carInfo2[info];
    }    
}

function checkMarked(el){
    if(el.checked){
        count++;
    } else {
        count --;
    }

    if(count > 2){
        el.checked = false;
        count--;
        return;
    }

    console.log(carArr);
    console.log(count);
}