// 1. Seleciona os elementos do HTML pelo ID
const questionContainer = document.getElementById('questionContainer');
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const heartLoader = document.getElementById('heartLoader'); 
const resultContainer = document.getElementById('resultContainer');
const gifResult = document.getElementById('gifResult'); // O elemento <video>

// =======================================================
// LÓGICA DO BOTÃO "NÃO" (FUGIR)
// =======================================================
noBtn.addEventListener("mouseover", () => {
    // Calcula o espaço útil para o botão se mover, subtraindo o próprio tamanho
    const containerWidth = questionContainer.offsetWidth - noBtn.offsetWidth;
    const containerHeight = questionContainer.offsetHeight - noBtn.offsetHeight;
    
    // Geração de coordenadas aleatórias dentro do limite
    const newX = Math.floor(Math.random() * containerWidth);
    
    // CORREÇÃO: Usando a altura (offsetHeight) para o movimento vertical (Y)
    const newY = Math.floor(Math.random() * containerHeight); 

    // Aplica a nova posição, fazendo o botão fugir
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
});


// =======================================================
// LÓGICA DO BOTÃO "SIM" (CONFIRMAR)
// =======================================================
yesBtn.addEventListener("click", () => {
    
    // Esconde os botões e mostra o carregador imediatamente
    noBtn.style.display = "none";
    yesBtn.style.display = "none";
    heartLoader.style.display = "block"; 
    
    // Define um atraso de 3 segundos
    const timeoutId = setTimeout(() => {
        
        // 1. Esconde o carregador
        heartLoader.style.display = "none";
        
        // 2. Mostra o resultado final
        resultContainer.style.display = "block"; // Usando 'block' para exibir o contêiner

        // 3. Inicia o vídeo de celebração
        gifResult.play(); 
    }, 3000);
});