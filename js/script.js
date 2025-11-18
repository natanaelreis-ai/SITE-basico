// ===== FUNÇÕES GERAIS =====
function trocarImagem(img) {
    document.getElementById("foto-principal").src = img.src;
}

// ===== AUTOMCOMPLETE =====
function inicializarAutocomplete() {
    const searchInput = document.getElementById('search-input');
    const autocompleteResults = document.getElementById('autocomplete-results');
    
    if (!searchInput) return;

    const motosLista = [
        "Honda CB 500 - 500cc - 47 CV",
        "Yamaha MT-07 - 689cc - 74 CV", 
        "Suzuki GSX-S750 - 749cc - 114 CV",
        "Kawasaki Ninja 650 - 649cc - 68 CV",
        "BMW G 310 R - 313cc - 34 CV",
        "Ducati Monster - 821cc - 109 CV"
    ];

    searchInput.addEventListener('input', function() {
        const termo = this.value.toLowerCase();
        if (autocompleteResults) autocompleteResults.innerHTML = '';
        
        if (termo.length === 0) {
            if (autocompleteResults) autocompleteResults.style.display = 'none';
            return;
        }
        
        const filtradas = motosLista.filter(moto => 
            moto.toLowerCase().includes(termo)
        );
        
        if (filtradas.length > 0 && autocompleteResults) {
            filtradas.forEach(moto => {
                const item = document.createElement('div');
                item.className = 'autocomplete-item';
                item.textContent = moto;
                item.addEventListener('click', function() {
                    searchInput.value = moto;
                    autocompleteResults.style.display = 'none';
                    window.location.href = 'index.html';
                });
                autocompleteResults.appendChild(item);
            });
            autocompleteResults.style.display = 'block';
        }
    });
}

// ===== DETALHES DA MOTO =====
function carregarDetalhesMoto() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const motos = {
        yamaha_mt07: {
            nome: "Yamaha MT-07",
            preco: "R$ 32.500,00",
            foto: "imagens/yamaha/mt-07 moto.webp",
            subtitulo: "2022 · GASOLINA",
            galeria:[
                "imagens/yamaha/mt-07 moto.webp",
                  



            ]
        },
   
   honda_cb500: {
            nome: "Honda CB 500",
            preco: "R$ 28.900,00",
            foto: "imagens/honda/Honda-CBR-500R-2023-1.jpg",
            subtitulo: "2023 · FLEX",
            galeria: [
                "imagens/honda/Honda-CBR-500R-2023-1.jpg",
                "imagens/honda/Honda-CBR-500R-2023-1.jpg",
                "imagens/honda/Honda-CBR-500R-2023-1.jpg"
               
            ],
            especificacoes: [
                "Motor: Bicilíndrico, 500cc, refrigeração líquida",
                "Potência: 47 CV",
                "Torque: 4,5 kgf·m",
                "Peso: 192 kg",
                "Consumo médio: 28 km/L",
                "Combustível: Flex",
                "Transmissão: 6 velocidades",
                "Freios: ABS, disco duplo na dianteira",
                "Suspensão: Garfo telescópico e monoamortecedor"
            ]
        },
        
        suzuki_gsx750: {
            nome: "Suzuki GSX-S750",
            preco: "R$ 35.800,00",
            foto: "imagens/suzuki/suzuki gsx 750.jpg",
            subtitulo: "2023 · GASOLINA",
            galeria: [
                "imagens/suzuki/suzuki gsx 750.jpg",
                "imagens/suzuki/suzuki gsx 750.jpg",
                "imagens/suzuki/suzuki gsx 750.jpg"
            ],
            especificacoes: [
                "Motor: 4 cilindros, 749cc, refrigeração líquida",
                "Potência: 114 CV",
                "Torque: 8,1 kgf·m",
                "Peso: 211 kg",
                "Consumo médio: 18 km/L",
                "Combustível: Gasolina",
                "Transmissão: 6 velocidades",
                "Freios: ABS, disco duplo na dianteira",
                "Suspensão: Garfo invertido e monoamortecedor"
            ]
        },
        
        kawasaki_ninja650: {
            nome: "Kawasaki Ninja 650",
            preco: "R$ 38.200,00",
            foto:  "imagens/kawasaki/ninja 650.webp",
            subtitulo: "2023 · GASOLINA",
            galeria: [
               "imagens/kawasaki/ninja 650.webp",
               "imagens/kawasaki/ninja 650.webp",
               "imagens/kawasaki/ninja 650.webp"
               
            ],
            especificacoes: [
                "Motor: Bicilíndrico, 649cc, refrigeração líquida",
                "Potência: 68 CV",
                "Torque: 6,5 kgf·m",
                "Peso: 193 kg",
                "Consumo médio: 24 km/L",
                "Combustível: Gasolina",
                "Transmissão: 6 velocidades",
                "Freios: ABS, disco duplo na dianteira",
                "Suspensão: Garfo telescópico e monoamortecedor"
            ]
        },
        
        bmw_g310r: {
            nome: "BMW G 310 R",
            preco: "R$ 26.500,00",
            foto: "imagens/bmw/bmw g310rr.jpg",
            subtitulo: "2023 · GASOLINA",
            galeria: [
                 "imagens/bmw/bmw g310rr.jpg",
                  "imagens/bmw/bmw g310rr.jpg",
                "imagens/bmw/bmw g310rr.jpg"
            ],
            especificacoes: [
                "Motor: Monocilíndrico, 313cc, refrigeração líquida",
                "Potência: 34 CV",
                "Torque: 2,8 kgf·m",
                "Peso: 164 kg",
                "Consumo médio: 30 km/L",
                "Combustível: Gasolina",
                "Transmissão: 6 velocidades",
                "Freios: ABS, disco simples",
                "Suspensão: Garfo telescópico e monoamortecedor"
            ]
        },
        
        ducati_monster: {
            nome: "Ducati Monster",
            preco: "R$ 45.900,00",
            foto: "imagens/ducati/ducati-monsters.jpg",
            subtitulo: "2023 · GASOLINA",
            galeria: [
                "imagens/ducati/ducati-monsters.jpg",
                "imagens/ducati/ducati-monsters.jpg",
                "imagens/ducati/ducati-monsters.jpg"
            ],
            especificacoes: [
                "Motor: Bicilíndrico, 821cc, refrigeração líquida",
                "Potência: 109 CV",
                "Torque: 8,7 kgf·m",
                "Peso: 175 kg",
                "Consumo médio: 16 km/L",
                "Combustível: Gasolina",
                "Transmissão: 6 velocidades",
                "Freios: ABS, disco duplo na dianteira",
                "Suspensão: Garfo invertido e monoamortecedor"
            ]
        }
    };
        if (motos[id]) {
        const moto = motos[id];
        
        document.getElementById("det-nome-moto").innerText = moto.nome;
        document.getElementById("preco-moto").innerText = moto.preco;
        document.getElementById("foto-principal").src = moto.foto;
        document.querySelector(".det-subtitulo").innerText = moto.subtitulo;
        
        // Atualizar galeria
        if (moto.galeria) {
            const miniaturasContainer = document.querySelector(".det-miniaturas");
            miniaturasContainer.innerHTML = '';
            moto.galeria.forEach(foto => {
                const img = document.createElement("img");
                img.src = foto;
                img.className = "mini";
                img.onclick = function() { trocarImagem(this); };
                miniaturasContainer.appendChild(img);
            });
        }
        
        // Atualizar especificações
        if (moto.especificacoes) {
            const especList = document.querySelector(".det-infos-lista");
            especList.innerHTML = '';
            moto.especificacoes.forEach(espec => {
                const li = document.createElement("li");
                const partes = espec.split(':');
                li.innerHTML = `<strong>${partes[0]}:</strong> ${partes[1]}`;
                especList.appendChild(li);
            });
        }
    }
}



// ===== FORMULÁRIO =====
function inicializarFormulario() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            this.reset();
        });
    }
}

// == INICIALIZAR TUDO QUANDO A PÁGINA CARREGAR 
document.addEventListener('DOMContentLoaded', function() {
    inicializarAutocomplete();
    inicializarFormulario();
    carregarDetalhesMoto();
});let index = 0;
const track = document.querySelector('.carousel-track');
const images = document.querySelectorAll('.carousel-img');
const total = images.length;

document.querySelector('.next').addEventListener('click', () => {
    index = (index + 1) % total;
    track.style.transform = `translateX(-${index * 100}%)`;
});

document.querySelector('.prev').addEventListener('click', () => {
    index = (index - 1 + total) % total;
    track.style.transform = `translateX(-${index * 100}%)`;
});
// --- Carrossel automático ---
let slideIndex = 0;
const slides = document.querySelectorAll(".carousel-slide");

function mudarSlide() {
    slides.forEach(s => s.classList.remove("active"));
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add("active");
}

// Ativa o primeiro slide
slides[0].classList.add("active");

// Troca a cada 5 segundos
setInterval(mudarSlide, 5000);


