document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. BOTÕES DE COPIAR CÓDIGO ---
    const terminais = document.querySelectorAll('.terminal');

    terminais.forEach(terminal => {
        const btnCopy = document.createElement('button');
        btnCopy.innerText = 'Copiar';
        btnCopy.className = 'copy-btn';
        btnCopy.setAttribute('aria-label', 'Copiar código do terminal');

        const codeElement = terminal.querySelector('code');

        btnCopy.addEventListener('click', async () => {
            const textToCopy = codeElement.innerText;
            
            try {
                // Tentativa usando a Clipboard API moderna
                await navigator.clipboard.writeText(textToCopy);
                sucessoCopia(btnCopy);
            } catch (err) {
                console.error('Falha ao copiar usando Clipboard API, tentando fallback...', err);
                fallbackCopyTextToClipboard(textToCopy, btnCopy);
            }
        });

        terminal.appendChild(btnCopy);
    });

    function sucessoCopia(button) {
        button.innerText = 'Copiado!';
        button.style.background = 'var(--terminal-text)';
        button.style.color = 'var(--terminal-bg)';
        
        setTimeout(() => {
            button.innerText = 'Copiar';
            button.style.background = 'rgba(0, 255, 0, 0.1)';
            button.style.color = 'var(--terminal-text)';
        }, 2000);
    }

    // Fallback de segurança caso a API de clipboard falhe em navegadores antigos
    function fallbackCopyTextToClipboard(text, button) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed"; 
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            document.execCommand('copy');
            sucessoCopia(button);
        } catch (err) {
            console.error('Fallback falhou', err);
            button.innerText = 'Erro';
        }
        document.body.removeChild(textArea);
    }

    // --- 2. DESTAQUE DO SUMÁRIO (Intersection Observer) ---
    // Esta abordagem é muito mais leve e fluida do que o evento de scroll antigo
    
    const linksSumario = document.querySelectorAll('.sidebar-index a');
    const sectionsTutorial = document.querySelectorAll('.tutorial-step');

    // Configurações do observador (aciona quando o título chega perto do topo da tela)
    const observerOptions = {
        root: null,
        rootMargin: '-120px 0px -60% 0px', // Ajuste para compensar a altura do Navbar fixo
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove a classe ativa de todos
                linksSumario.forEach(link => link.classList.remove('active-link'));
                
                // Adiciona a classe ativa no link correspondente ao ID da seção visível
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.sidebar-index a[href="#${id}"]`);
                
                if (activeLink) {
                    activeLink.classList.add('active-link');
                }
            }
        });
    }, observerOptions);

    // Observa cada passo do tutorial
    sectionsTutorial.forEach(section => {
        observer.observe(section);
    });
});