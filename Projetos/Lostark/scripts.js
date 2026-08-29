var imagensTabela = 0
// Criar Lista de classes no select-menu
var ClassesNoGame = ["Aeromancer", "Arcana", "Artillerist", "Artist", "Bard", "Berserker", "Breaker", "Deadeye", "Deathblade", "Destroyer", "Glaivier", "Gunlancer", "Gunslinger", "Paladin","Reaper", "Scouter", "Scrapper", "Shadowhunter" ,"Sharpshooter", "Slayer", "Sorceress", "Souleater", "Soulfist", "Striker" ,"Summoner", "Wardancer"]

function  gerarClassesSelect(){
    for(var i=0;i<26;i++){
        
        const listaDeClass = document.getElementById("optionsId")
    
        const LiOption = document.createElement("li")
        LiOption.classList.add("option")
        
        const imgClass = document.createElement('img');
        imgClass.src = `icones/${ClassesNoGame[i]}.png`
        imgClass.classList.add("option-img")
        LiOption.appendChild(imgClass)
    
        const spanClassLi = document.createElement('span')
        spanClassLi.classList.add("option-text")
        spanClassLi.innerHTML = ClassesNoGame[i]
        LiOption.appendChild(spanClassLi)
    
        listaDeClass.appendChild(LiOption)
    
    }
}

gerarClassesSelect()

// select class

const optionMenu = document.querySelector(".select-menu"),
        selectBtn = optionMenu.querySelector(".select-btn"),
        options = optionMenu.querySelectorAll(".option"),
        sBtn_text = optionMenu.querySelector(".sBtn-text");

selectBtn.addEventListener("click", () => optionMenu.classList.toggle("active"))

options.forEach(option => {
    option.addEventListener("click", ( ) => { 
        let selectedOpition = option.querySelector(".option-text").innerText
        sBtn_text.innerText = selectedOpition
        optionMenu.classList.remove("active")
        
    })
})


// ABRIR MODAL DO TO DO BONECOS

var modal = document.getElementById("myModal")
var mudarOpacity = document.getElementById("mudarOpacity")
var Btn = document.getElementById("myBtn")
var span = document.getElementsByClassName("close")[0]

Btn.onclick = function() {
    modal.style.display = "block"
    mudarOpacity.style.opacity = "0.3"
}

span.onclick = function() {
    modal.style.display = "none"
    mudarOpacity.style.opacity = "1"
    window.location.reload();
}

// LISTA TO DO BONECOS

const todoForm = document.querySelector("#form-ToDo")

const ToDoNick = document.querySelector("#ToDoNick")
const ToDoLvl = document.querySelector("#ToDoLvl")
const ToDoAtkPower = document.querySelector("#ToDoAtkPower")
const ToDoMaxHp = document.querySelector("#ToDoMaxHp")

const select_ToDoStatusUm = document.querySelector("#select_ToDoStatusUm")
const select_ToDoStatusDois = document.querySelector("#select_ToDoStatusDois")

const ToDoStatusUm = document.querySelector("#ToDoStatusUm")
const ToDoStatusDois = document.querySelector("#ToDoStatusDois")
const modalAdd = document.querySelector("#myModal")

const saveTodo = (text, text2, text3, text4, text5, text6, text7, text8, text9,text10, save = 1) =>{


    const todoList = document.createElement("div")
    todoList.classList.add("ToDo-Lista")
    todoList.id = "RemoverTeste"

    const ToDo = document.createElement("div")
    ToDo.classList.add("ToDo")
    todoList.appendChild(ToDo)

    const img = document.createElement('img');
    img.src = `icones/${text}.png`
    img.classList.add("option-img","ToDoImg")
    ToDo.appendChild(img)

    const ToDoClass = document.createElement("div")
    ToDoClass.classList.add("ToDoClass")
    const ToDoSpan_1 = document.createElement("div")
    ToDoSpan_1.classList.add("ToDoLabel")
    ToDoClass.appendChild(ToDoSpan_1)
    const SpanClass = document.createElement("span")
    SpanClass.textContent = "Class:" 
    ToDoSpan_1.appendChild(SpanClass)
    const ToDoClassP = document.createElement("p")
    ToDoClassP.classList.add("ToDoP")
    ToDoClassP.innerHTML = text
    ToDoSpan_1.appendChild(ToDoClassP)
    ToDo.appendChild(ToDoClass)

    const NickELevel = document.createElement("div")
    NickELevel.classList.add("NickELevel")
    const DivNick = document.createElement("div")
    DivNick.classList.add("ToDoLabel","ToDoLabel_List")
    DivNick.id = "NickELevelNick"
    NickELevel.appendChild(DivNick)
    const spanNick = document.createElement("span")
    spanNick.textContent = "Nick:" 
    DivNick.appendChild(spanNick)
    const NickP = document.createElement("p")
    NickP.classList.add("ToDoP", "TestedoPdoNick")
    NickP.innerText = text2
    DivNick.appendChild(NickP)
    const DivGScore = document.createElement("div")
    DivGScore.classList.add("ToDoLabel")
    NickELevel.appendChild(DivGScore)
    const spanGScore = document.createElement("span")
    spanGScore.textContent = "G.Score:" 
    DivGScore.appendChild(spanGScore)
    const GScoreP = document.createElement("p")
    GScoreP.classList.add("ToDoP")
    GScoreP.innerHTML = text3
    DivGScore.appendChild(GScoreP)
    ToDo.appendChild(NickELevel)

    const AtkEMaxHp = document.createElement("div")
    AtkEMaxHp.classList.add("AtkEMaxHp")
    const DivAtk = document.createElement("div")
    DivAtk.classList.add("ToDoLabel","ToDoLabel_List")
    AtkEMaxHp.appendChild(DivAtk)
    const spanAtk = document.createElement("span")
    spanAtk.textContent = "Atk.P:" 
    DivAtk.appendChild(spanAtk)
    const AtkP = document.createElement("p")
    AtkP.classList.add("ToDoP")
    AtkP.innerHTML = text4
    DivAtk.appendChild(AtkP)
    const DivHp = document.createElement("div")
    DivHp.classList.add("ToDoLabel")
    AtkEMaxHp.appendChild(DivHp)
    const spanHp = document.createElement("span")
    spanHp.textContent = "MaxHp:" 
    DivHp.appendChild(spanHp)
    const HpP = document.createElement("p")
    HpP.classList.add("ToDoP")
    HpP.innerHTML = text5
    DivHp.appendChild(HpP)
    ToDo.appendChild(AtkEMaxHp)

    const StatusPricipalESecundario = document.createElement("div")
    StatusPricipalESecundario.classList.add("StatusPricipalESecundario")
    const DivStatusPricipal = document.createElement("div")
    DivStatusPricipal.classList.add("ToDoLabel","ToDoLabel_List")
    StatusPricipalESecundario.appendChild(DivStatusPricipal)
    const spanStatusPricipal = document.createElement("span")
    spanStatusPricipal.innerHTML = text6
    DivStatusPricipal.appendChild(spanStatusPricipal)
    const StatusPricipalP = document.createElement("p")
    StatusPricipalP.classList.add("ToDoP")
    StatusPricipalP.innerHTML = text8
    DivStatusPricipal.appendChild(StatusPricipalP)
    const DivSecundario = document.createElement("div")
    DivSecundario.classList.add("ToDoLabel")
    StatusPricipalESecundario.appendChild(DivSecundario)
    const spanSecundario = document.createElement("span")
    spanSecundario.innerHTML = text7
    DivSecundario.appendChild(spanSecundario)
    const SecundarioP = document.createElement("p")
    SecundarioP.classList.add("ToDoP")
    SecundarioP.innerHTML = text9
    DivSecundario.appendChild(SecundarioP)
    ToDo.appendChild(StatusPricipalESecundario)

    const PreFoto = document.createElement("div")
    PreFoto.classList.add("PreFoto")
    const imgP = document.createElement("img")
    imgP.src = text10
    imgP.classList.add("PrevFotoPerfil")
    PreFoto.appendChild(imgP)
    ToDo.appendChild(PreFoto)

    const BtnEditarRemover = document.createElement("div")
    BtnEditarRemover.classList.add("BtnEditarRemover")
    const deleteBtn = document.createElement("button")
    deleteBtn.classList.add("remove-todo")
    deleteBtn.innerHTML = "Apagar"
    deleteBtn.type = "submit"
    BtnEditarRemover.appendChild(deleteBtn)
    ToDo.appendChild(BtnEditarRemover)

    if (save) {
        saveTodoLocalStorage({text, text2, text3, text4, text5, text6, text7, text8, text9, text10});
    }

    modalAdd.appendChild(todoList)

    ToDoNick.value = ""
    // ToDoLvl.value = ""
    // ToDoAtkPower.value = ""
    // ToDoMaxHp.value = ""
    // ToDoStatusUm.value = ""
    // ToDoStatusDois.value = ""
}

todoForm.addEventListener("submit", (e) => {
    e.preventDefault()

    var reader = new FileReader()

    reader.addEventListener('load', function (){
        const testeReader = reader.result
        const inputValueUm = sBtn_text.innerHTML
        const inputValueDois = ToDoNick.value
        const inputValueTres = ToDoLvl.value
        const inputValueQuatro = ToDoAtkPower.value
        const inputValueCinco = ToDoMaxHp.value

        const inputValueSeis = select_ToDoStatusUm.value
        const inputValueSete = select_ToDoStatusDois.value

        const inputValueOito = ToDoStatusUm.value
        const inputValueNove = ToDoStatusDois.value

        if (inputValueUm && inputValueDois && inputValueTres && inputValueQuatro && inputValueCinco && inputValueSeis && inputValueSete && inputValueOito && inputValueNove && testeReader) {
            saveTodo(inputValueUm, inputValueDois,inputValueTres,inputValueQuatro,inputValueCinco, inputValueSeis, inputValueSete, inputValueOito,inputValueNove, testeReader)
        }
    })

    reader.readAsDataURL(document.getElementById('file').files[0])
})



document.addEventListener("click", (e) => {
    const targetEl = e.target
    const parentEl = targetEl.closest("#RemoverTeste")
    let todoTitle
 
    if (parentEl && parentEl.querySelector("#NickELevelNick p")) {
        todoTitle = parentEl.querySelector("#NickELevelNick p").innerText || ""
    }

    if(targetEl.classList.contains("remove-todo")) {
        parentEl.remove()

        removeTodoLocalStorage(todoTitle)
    }

    console.log(todoTitle)
})

const getTodosLocalStorage = () => {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    
    return todos;
};
  


const loadTodos = () => {
    const todos = getTodosLocalStorage();
  
    todos.forEach((todoList) => {
      saveTodo(todoList.text, todoList.text2, todoList.text3, todoList.text4, todoList.text5, todoList.text6, todoList.text7, todoList.text8, todoList.text9,todoList.text10, 0);
    });
};

const saveTodoLocalStorage = (todoList) => {
    const todos = getTodosLocalStorage();
  
    todos.push(todoList);
  
    localStorage.setItem("todos", JSON.stringify(todos));
    
};
  
const removeTodoLocalStorage = (todoText) => {
    const todos = getTodosLocalStorage();
    
    const filteredTodos = todos.filter((todoList) => todoList.text2 != todoText);
  
    localStorage.setItem("todos", JSON.stringify(filteredTodos));
};

loadTodos()

// CHECKBOX E NICKS

var nomeschar = []
var users = JSON.parse(localStorage.getItem('todos'))
for(var i=0;i<users.length;i++){
    var usersV = users[i].text2
    nomeschar.push(usersV)
}


var imagensTabela = []
for(var i=0;i<users.length;i++){
    var ClassName = users[i].text
    imagensTabela.push(ClassName)
}

function testeTabela() {
    var tb = document.getElementById("testetabela") 
    var tbDois = document.getElementById("weekses")
    var arrCheck = []
    var arrClass = []
    var linha = []
    var classs = []

    

    for(var i=0;i<21;i++){
        
        var checkboxhtml = 
        `<div>
            <div class="checkbox-wrapper-31">
                <input class="checkteste" type="checkbox" id="Check${i}" name="check" value=""  />
                <svg viewBox="0 0 35.6 35.6">
                <circle class="background" cx="17.8" cy="17.8" r="17.8"></circle>
                <circle class="stroke" cx="17.8" cy="17.8" r="14.37"></circle>
                <polyline class="check" points="11.78 18.12 15.55 22.23 25.17 12.87"></polyline>
                </svg>
            </div>
        </div>`
        
        arrCheck.push(checkboxhtml)
    }

    for(var i=0;i<users.length;i++){
    
        var fotoclass = 
        `<div class="arrumar_img">
            <div class="logoenomealinhado">
                <img src="icones/${imagensTabela[i]}.png" alt="">
                <h3>${nomeschar[i]}</h3>
            </div>
        </div>`
        
        arrClass.push(fotoclass)
    }

    for(var i=0;i<users.length;i++){
        var linhaaa = `linha${[i]}`
        var classssss = `classs${[i]}`

        linha.push(linhaaa)
        classs.push(classssss)
    }

    for (let i = 0; i < arrClass.length; i++) {
        linha[i] = tb.insertRow()
        classs[i] = linha[i].insertCell()
        classs[i].innerHTML = arrClass[i]
        
    }

    function linhaAll() {
        var u = 0
        for (let i = 0; i < users.length; i++) {
            for (let j = 0; j < 3; j++) {
                var checkboxx = linha[i].insertCell()
                checkboxx.innerHTML = arrCheck[j+u]
            }
            u += 3
        }
    }

    linhaAll() 

    function aaasasas() {
        let checkName = document.getElementsByName("check")
        var linhaaa = tbDois.insertRow()
        for (let i = 0; i < 1; i++) {
            var tesadadsasd = linhaaa.insertCell()
            var tesadadsasd2 = linhaaa.insertCell()
            var tesadadsasd3 = linhaaa.insertCell()

            tesadadsasd.innerHTML = arrCheck[checkName.length]
            tesadadsasd2.innerHTML = arrCheck[checkName.length]
            tesadadsasd3.innerHTML = arrCheck[checkName.length]
        }
        
    }

    aaasasas()
}

testeTabela()


const checkUm = document.querySelectorAll(".checkteste")

function testeee() {
    let checkName = document.getElementsByName("check")
    
    for(var i=0;i<checkName.length;i++){
        if (checkName[i].checked) {
            localStorage.setItem("checkbox"+[i], "true")
        }else{
            localStorage.setItem("checkbox"+[i], "false")
        }
    } 
}

checkUm.forEach(function(cbox){
    cbox.addEventListener('change', testeee) 
    }
)

function CheckLoad(){
    let checkName = document.getElementsByName("check")
    for(var i=0;i<checkName.length;i++){
        if (localStorage.getItem("checkbox"+[i]) == "true") {
            document.querySelector("#Check"+[i]).checked = true
        } else {
            document.querySelector("#Check"+[i]).checked = false
        }
    }
    
} 

CheckLoad()

// criar botoes perfil

for(var i=0;i<users.length;i++){
    const CriarBtn = document.getElementById("trocaPerfil")

    const btnPefil = document.createElement("button")
    btnPefil.classList.add("btn", "button")
    btnPefil.id = `b${i}`
    btnPefil.style.backgroundImage = `url('icones/${imagensTabela[i]}.png')`
    CriarBtn.appendChild(btnPefil)
}


// BOTOES PERFIL MUDAR 

var ImagemPerfil = document.getElementById("ImagemPerfil")

var PerfilNick = document.getElementById("PerfilNick")
var PerfilAtk = document.getElementById("PerfilAtk")
var PerfilHp = document.getElementById("PerfilHp")
var PerfilStatusUm = document.getElementById("PerfilStatusUm")
var PerfilStatusDois = document.getElementById("PerfilStatusDois")
var CmbStatusUm = document.getElementById("CmbStatusUm")
var CmbStatusDois = document.getElementById("CmbStatusDois")
var fotoDoBoneco = document.querySelector("#personagem_fotoId")


if(imagensTabela != 0){
    ImagemPerfil.src = `icones/${imagensTabela[0]}.png`
}


PerfilNick.innerHTML = users[0].text2
PerfilAtk.innerHTML = users[0].text4
PerfilHp.innerHTML = users[0].text5
CmbStatusUm.innerHTML = users[0].text6
CmbStatusDois.innerHTML = users[0].text7
PerfilStatusUm.innerHTML = users[0].text8
PerfilStatusDois.innerHTML = users[0].text9

fotoDoBoneco.src = users[0].text10

function atribuirEvento(id, ImagemPerfil ,PerfilNick, PerfilAtk, PerfilHp, CmbStatusUm, CmbStatusDois,PerfilStatusUm, PerfilStatusDois, fotoDoBoneco){      
    document.getElementById(id).addEventListener("click", function(){

    document.getElementById("ImagemPerfil").src = ImagemPerfil;
    document.getElementById("PerfilNick").innerHTML = PerfilNick;
    document.getElementById("PerfilAtk").innerHTML = PerfilAtk;
    document.getElementById("PerfilHp").innerHTML = PerfilHp;
    document.getElementById("CmbStatusUm").innerHTML = CmbStatusUm;
    document.getElementById("CmbStatusDois").innerHTML = CmbStatusDois;
    document.getElementById("PerfilStatusUm").innerHTML = PerfilStatusUm;
    document.getElementById("PerfilStatusDois").innerHTML = PerfilStatusDois;
    document.querySelector("#personagem_fotoId").src = fotoDoBoneco
});
}

var x = document.getElementsByClassName('btn');

for (i = 0; i < x.length; i++){
    var ev = x[i].id;

    var ImagemPerfil = `icones/${imagensTabela[i]}.png`
    var PerfilNick = users[i].text2;
    var PerfilAtk = users[i].text4;
    var PerfilHp = users[i].text5;
    var CmbStatusUm = users[i].text6;
    var CmbStatusDois = users[i].text7;
    var PerfilStatusUm = users[i].text8;
    var PerfilStatusDois = users[i].text9;

    var fotoDoBoneco = users[i].text10

    atribuirEvento(ev,ImagemPerfil, PerfilNick, PerfilAtk, PerfilHp, CmbStatusUm, CmbStatusDois, PerfilStatusUm, PerfilStatusDois, fotoDoBoneco);
}

