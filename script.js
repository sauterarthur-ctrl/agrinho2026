// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {

    // ----- 1. MENU HAMBURGUER (Mobile) -----
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Fecha o menu mobile ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ----- 2. ATUALIZAÇÃO DO LINK ATIVO NO SCROLL -----
    const sections = document.querySelectorAll('section[id]');
    
    function navHighlighter() {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // Ajuste para o header fixo
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.add('active');
            } else {
                document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', navHighlighter);

    // ----- 3. CONTADOR ANIMADO (Números da Seção Práticas) -----
    function iniciarContadores() {
        const contadores = document.querySelectorAll('.numero-contador');
        const velocidade = 200; // Quanto menor, mais rápido

        contadores.forEach(contador => {
            const atualizarContador = () => {
                const alvo = parseInt(contador.getAttribute('data-alvo'));
                const atual = parseInt(contador.innerText);
                const incremento = Math.ceil(alvo / velocidade);

                if (atual < alvo) {
                    contador.innerText = atual + incremento;
                    setTimeout(atualizarContador, 20);
                } else {
                    contador.innerText = alvo;
                }
            };
            
            // Verifica se o elemento está visível para começar a contar
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        atualizarContador();
                        observer.unobserve(entry.target); // Para de observar depois que começa
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(contador);
        });
    }

    iniciarContadores();

    // ----- 4. VALIDAÇÃO DO FORMULÁRIO DE NEWSLETTER -----
    const form = document.getElementById('form-newsletter');
    const mensagemDiv = document.getElementById('mensagem-form');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Impede o recarregamento da página
            
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            
            // Reset da mensagem
            mensagemDiv.textContent = '';
            mensagemDiv.className = 'form-mensagem';
            
            // Validação simples
            if (nome === '' || email === '') {
                mensagemDiv.textContent = 'Por favor, preencha todos os campos.';
                mensagemDiv.classList.add('erro');
                return;
            }
            
            if (!isValidEmail(email)) {
                mensagemDiv.textContent = 'Por favor, insira um endereço de e-mail válido.';
                mensagemDiv.classList.add('erro');
                return;
            }
            
            // Simulação de envio bem sucedido
            mensagemDiv.textContent = `Obrigado, ${nome.split(' ')[0]}! Você foi inscrito com sucesso no Agro Forte. 🌱`;
            mensagemDiv.classList.add('sucesso');
            
            // Limpa o formulário (opcional)
            form.reset();
        });
    }

    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // ----- 5. EFEITO SUAVE NO SCROLL PARA LINKS INTERNOS (COMPLEMENTAR) -----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

}); // Fim do DOMContentLoaded