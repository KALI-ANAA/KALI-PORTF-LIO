// 1. Feedback no formulário (AGORA COM MODAL PERSONALIZADO)
document.querySelector("form").addEventListener("submit", function(e){
  e.preventDefault();
  
  // Exibe o modal
  const modal = document.getElementById('success-modal');
  modal.classList.add('show');
  
  // Reseta o formulário
  this.reset();
});

// 1.1. Lógica para fechar o modal ao clicar no botão
document.getElementById('close-modal-btn').addEventListener('click', function() {
    const modal = document.getElementById('success-modal');
    modal.classList.remove('show');
});


// 2. FUNÇÃO: EFEITO DE ESCRITA (TYPING EFFECT)
function setupTypingEffect() {
    // Procura o elemento span onde o nome será digitado
    const textElement = document.getElementById('typing-text');
    if (!textElement) return;

    // O texto completo a ser digitado
    const fullText = "Kali"; 
    let i = 0;
    
    // Limpa o texto original (apenas para garantir)
    textElement.textContent = '';
    
    // Adiciona o cursor piscante no início
    textElement.innerHTML = `<span class="neon-cursor">|</span>`; 

    function type() {
        if (i < fullText.length) {
            // Adiciona o próximo caractere antes do cursor
            textElement.textContent = fullText.substring(0, i + 1);
            i++;
            // Re-adiciona o cursor piscante
            textElement.innerHTML += `<span class="neon-cursor">|</span>`; 
            setTimeout(type, 150); // Velocidade de digitação
        } else {
            // Remove o cursor após a digitação
            const cursor = textElement.querySelector('.neon-cursor');
            if (cursor) {
                cursor.remove();
            }
        }
    }
    
    // Inicia a digitação após o h1 aparecer (cerca de 1 segundo)
    setTimeout(type, 1000); 
}


// 3. FUNÇÃO: INDICADOR DE SEÇÃO ATIVA NA BARRA DE NAVEGAÇÃO
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5 // 50% da seção visível ativa o link
};

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Remove a classe 'active' de todos os links
            navLinks.forEach(link => link.classList.remove('active'));

            // Adiciona a classe 'active' ao link correspondente à seção visível
            const targetId = entry.target.id;
            const activeLink = document.querySelector(`.nav-links a[href="#${targetId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, observerOptions);

// Observa cada seção
sections.forEach(section => {
    sectionObserver.observe(section);
});


// 4. ANIMAÇÃO DE ENTRADA E INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", () => {
    // Animação de Entrada Sequencial na Seção Inicial (Home)
    const animatedElements = document.querySelectorAll('#inicio .animated-element');
    let baseDelay = 0.5;

    animatedElements.forEach((element, index) => {
        let delay = parseFloat(element.dataset.delay) || (baseDelay + (index * 0.3));
        
        element.classList.remove('initial-hidden');
        element.style.transitionDelay = `${delay}s`;
        
        setTimeout(() => {
            element.classList.add('visible');
        }, 10); 
    });
    
    // Inicia o efeito de digitação após o carregamento inicial
    setupTypingEffect();
});