// Aguarda o carregamento completo do DOM antes de executar os scripts
document.addEventListener("DOMContentLoaded", () => {

    // 1. LÓGICA DO MENU MOBILE
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active"); // Alterna a visibilidade do menu
        });
    }

    // Fechar o menu mobile automaticamente ao clicar em qualquer link da navegação
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    // 2. LÓGICA DO TEMA ESCURO (DARK MODE) COM PERSISTÊNCIA DE DADOS
    const themeBtn = document.getElementById("theme-toggle");

    // Verifica no LocalStorage se o usuário já havia escolhido o tema escuro antes
    if (localStorage.getItem("tema") === "dark") {
        document.body.classList.add("dark");
    }

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark"); // Aplica ou remove a classe CSS '.dark'

            // Salva a preferência do usuário no navegador para acessos futuros
            if (document.body.classList.contains("dark")) {
                localStorage.setItem("tema", "dark");
            } else {
                localStorage.setItem("tema", "light");
            }
        });
    }

    // 3. VALIDAÇÃO DO FORMULÁRIO E SIMULAÇÃO DE ENVIO
    const form = document.getElementById("contact-form");
    const msg = document.getElementById("form-msg"); // Captura a tag <p> criada no HTML

    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault(); // Impede o recarregamento da página (comportamento padrão do form)

            // Captura os valores e remove espaços em branco nas pontas com o trim()
            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const mensagem = document.getElementById("mensagem").value.trim();

            // Expressão Regular (Regex) para validar o formato do e-mail (ex: usuario@dominio.com)
            const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Validação 1: Campos não podem estar vazios
            if (!nome || !email || !mensagem) {
                msg.innerText = "Erro: Preencha todos os campos!";
                msg.style.color = "red";
                return; // Interrompe a execução da função
            }

            // Validação 2: O e-mail deve ter um formato válido
            if (!emailValido.test(email)) {
                msg.innerText = "Erro: Email inválido!";
                msg.style.color = "red";
                return;
            }

            // Simulação de Sucesso
            msg.innerText = "Sucesso! Mensagem simulada e enviada com êxito.";
            msg.style.color = "#2ecc71"; // Verde agradável para o tema claro e escuro

            form.reset(); // Limpa os campos do formulário
            
            // Remove a mensagem de sucesso após 5 segundos para limpar a tela
            setTimeout(() => {
                msg.innerText = "";
            }, 5000);
        });
    }

});