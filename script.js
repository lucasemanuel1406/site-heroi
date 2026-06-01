
const questions = [
    {
    q:"Qual superpoder você escolheria?",
    a:["Controlar o tempo","Ler mentes","Voar","Manipular elementos"]
    },
    {
    q:"Qual ambiente você prefere?",
    a:["Floresta mágica","Cidade futurista","Montanhas geladas","Deserto misterioso"]
    },
    {
    q:"Como seus amigos te descrevem?",
    a:["Corajoso","Inteligente","Engraçado","Misterioso"]
    },
    {
    q:"Qual é seu maior objetivo?",
    a:["Proteger pessoas","Descobrir segredos","Ficar mais forte","Mudar o mundo"]
    },
    {
    q:"Em uma crise você:",
    a:["Lidera","Planeja","Improvisa","Observa"]
    },
    {
    q:"Qual animal mais te representa?",
    a:["Lobo","Águia","Dragão","Raposa"]
    },
    {
    q:"Qual elemento você escolheria?",
    a:["Fogo","Água","Terra","Ar"]
    },
    {
    q:"Qual arma usaria?",
    a:["Espada","Arco","Cajado","Adagas"]
    },
    {
    q:"Qual defeito mais combina com você?",
    a:["Impulsividade","Orgulho","Teimosia","Desconfiança"]
    },
    {
    q:"O que mais valoriza?",
    a:["Liberdade","Conhecimento","Poder","Amizade"]
    }
    ];
    
    const names = [
    "Kael Stormborn",
    "Luna Solaris",
    "Orion Shadow",
    "Nyra Moonblade",
    "Axel Drakon",
    "Lyra Starwind"
    ];
    
    const classes = [
    "Guerreiro Celestial",
    "Mago Arcano",
    "Guardião da Natureza",
    "Assassino Sombrio",
    "Explorador Dimensional",
    "Cavaleiro Estelar"
    ];
    
    const rarities = [
    "Comum",
    "Raro",
    "Épico",
    "Lendário",
    "Mítico"
    ];
    
    const skills = [
    "Chama Eterna",
    "Visão Astral",
    "Escudo Temporal",
    "Lâmina Fantasma",
    "Tempestade Arcana",
    "Passo Sombrio"
    ];
    
    const kingdoms = [
    "Astrália",
    "Drakoria",
    "Lunaris",
    "Eldoria",
    "Nova Arcadia"
    ];
    
    const weapons = [
    "Espada Solar",
    "Arco Celestial",
    "Cajado Arcano",
    "Lâminas Gêmeas",
    "Martelo Estelar"
    ];
    
    let current = 0;
    let answers = [];
    
    const home = document.getElementById("home");
    const quiz = document.getElementById("quiz");
    const result = document.getElementById("result");
    
    document.getElementById("startBtn").addEventListener("click", () => {
    home.classList.remove("active");
    quiz.classList.add("active");
    showQuestion();
    });
    
    function showQuestion(){
    
    const q = questions[current];
    
    document.getElementById("question").textContent = q.q;
    
    const container = document.getElementById("answers");
    container.innerHTML = "";
    
    q.a.forEach(option => {
    
    const btn = document.createElement("button");
    
    btn.className = "answer-btn";
    btn.textContent = option;
    
    btn.onclick = () => {
    
    answers.push(option);
    current++;
    
    if(current < questions.length){
    showQuestion();
    }else{
    generateCharacter();
    }
    
    };
    
    container.appendChild(btn);
    
    });
    
    }
    
    function random(arr){
    return arr[Math.floor(Math.random()*arr.length)];
    }
    
    function generateCharacter(){
    
    quiz.classList.remove("active");
    result.classList.add("active");
    
    const name = random(names);
    const heroClass = random(classes);
    const rarity = random(rarities);
    
    const power = Math.floor(Math.random()*31)+70;
    
    document.getElementById("charName").textContent = name;
    document.getElementById("charClass").textContent = heroClass;
    
    document.getElementById("rarity").textContent = rarity;
    
    document.getElementById("personality").textContent =
    `Você é alguém determinado, criativo e adaptável. Suas escolhas demonstram coragem para enfrentar desafios e inteligência para encontrar soluções únicas.`;
    
    document.getElementById("story").textContent =
    `${name} nasceu no reino de ${random(kingdoms)} e desde cedo demonstrou talentos extraordinários. Após enfrentar inúmeras batalhas e desafios, tornou-se uma figura lendária conhecida por sua coragem, liderança e capacidade de proteger aqueles que ama. Sua jornada continua inspirando aventureiros por todo o mundo.`;
    
    const skillList = document.getElementById("skills");
    
    for(let i=0;i<3;i++){
    
    const li = document.createElement("li");
    li.textContent = random(skills);
    
    skillList.appendChild(li);
    
    }
    
    document.getElementById("weapon").textContent = random(weapons);
    document.getElementById("kingdom").textContent = random(kingdoms);
    
    document.getElementById("quote").textContent =
    "Seu destino é escrito pelas escolhas que você faz hoje.";
    
    document.getElementById("powerValue").textContent = power + "%";
    
    setTimeout(()=>{
    document.getElementById("powerFill").style.width = power + "%";
    },300);
    
    document.getElementById("avatar").innerHTML = `
    <svg width="150" height="150" viewBox="0 0 200 200">
    <circle cx="100" cy="70" r="40" fill="#facc15"/>
    <rect x="60" y="110" width="80" height="60" rx="10" fill="#7c3aed"/>
    </svg>
    `;
    
    let achievement = "";
    
    if(rarity === "Mítico"){
    achievement += "🏆 Conquista Desbloqueada: Lenda Viva<br>";
    }
    
    if(power > 95){
    achievement += "⚡ Conquista Desbloqueada: Energia Infinita";
    }
    
    document.getElementById("achievement").innerHTML = achievement;
    
    }