document.addEventListener('DOMContentLoaded', () => {
    let slideIndex = 0;
    const slides = document.querySelectorAll('.slide');
    const slidesPorVez = 4;

    function showSlides() {
        // Esconde todos
        slides.forEach(slide => {
            slide.style.display = "none";
        });

        // Mostra 4 slides
        for (let i = 0; i < slidesPorVez; i++) {
            let index = slideIndex + i;

            if (index < slides.length) {
                slides[index].style.display = "block";
            }
        }

        slideIndex += slidesPorVez;

        // Se passar do total, volta pro início
        if (slideIndex >= slides.length) {
            slideIndex = 0;
        }

        setTimeout(showSlides, 3000);
    }

    showSlides();

    const botaoAdicionarCarrinho = document.querySelectorAll('.adicionar-carrinho');
    botaoAdicionarCarrinho.forEach(botao => {
        botao.addEventListener('click', () => {
            alert('Produto adicionado ao carrinho!');
        });
    });

    // Função para cadastrar com Google
    const loginGoogle = () => {
        // Simulação de login com Google
        const usuario = {
            email: 'usuario@exemplo.com', // Aqui você deve pegar os dados do Google
            nome: 'Nome do Usuário',
            // Outros dados que você deseja pegar
        };

        // Salvar dados localmente
        localStorage.setItem('email', usuario.email);
        localStorage.setItem('nome', usuario.nome);

        // Enviar dados para o backend
        fetch('http://localhost:3000/cadastro', { // Atualize aqui
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(usuario)
        })
        .then(response => response.json())
        .then(data => {
            console.log('Cadastro realizado com sucesso:', data);
            // Redirecionar para a página de conta
            window.location.href = 'conta.html';
        })
        .catch(error => {
            console.error('Erro ao cadastrar:', error);
        });
    };

    // Adicionando evento ao botão de cadastro com Google
    const botaoLoginGoogle = document.getElementById('login-google');
    if (botaoLoginGoogle) {
        botaoLoginGoogle.addEventListener('click', loginGoogle);
    }
});
