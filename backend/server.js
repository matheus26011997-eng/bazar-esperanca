const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// CORS adicional para garantir
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// ============================================
// PRODUTOS DO BAZAR ESPERANÇA
// ============================================
let produtos = [
    // VESTIDOS
    {
        id: 1,
        nome: "Vestido Estampado",
        descricao: "Vestido leve e alegre, tamanho P - R$5,00",
        preco: 5.00,
        categoria: "vestidos",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.12 (3).jpeg",
        destaque: true
    },
    {
        id: 2,
        nome: "Vestido Longo",
        descricao: "Vestido longo, tamanho G - R$15,00",
        preco: 15.00,
        categoria: "vestidos",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.12 (2).jpeg",
        destaque: true
    },
    {
        id: 3,
        nome: "Vestido Curto",
        descricao: "Vestido curto e moderno, tamanho G - R$10,00",
        preco: 10.00,
        categoria: "vestidos",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.08.19 (2).jpeg",
        destaque: false
    },
    {
        id: 4,
        nome: "Vestido Floral",
        descricao: "Vestido floral alegre, tamanho G - R$10,00",
        preco: 10.00,
        categoria: "vestidos",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.08.19.jpeg",
        destaque: false
    },
    {
        id: 5,
        nome: "Vestido Leve",
        descricao: "Vestido leve e confortável, tamanho G - R$3,00",
        preco: 3.00,
        categoria: "vestidos",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.08.19 (4).jpeg",
        destaque: true
    },
    {
        id: 6,
        nome: "Vestido Delicado",
        descricao: "Vestido delicado, tamanho P - R$3,00",
        preco: 3.00,
        categoria: "vestidos",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.08.19 (3).jpeg",
        destaque: false
    },
    {
        id: 7,
        nome: "Vestido Versátil",
        descricao: "Vestido versátil, tamanho único - R$10,00",
        preco: 10.00,
        categoria: "vestidos",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.08.19 (1).jpeg",
        destaque: false
    },

    // BLUSAS
    {
        id: 8,
        nome: "Blusa Básica",
        descricao: "Blusa básica, tamanho G - R$5,00",
        preco: 5.00,
        categoria: "blusas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.13 (2).jpeg",
        destaque: true
    },
    {
        id: 9,
        nome: "Blusa Estilosa",
        descricao: "Blusa com detalhes, tamanho M - R$5,00",
        preco: 5.00,
        categoria: "blusas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.13 (1).jpeg",
        destaque: false
    },
    {
        id: 10,
        nome: "Blusa Leve",
        descricao: "Blusa leve, tamanho P - R$5,00",
        preco: 5.00,
        categoria: "blusas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.13.jpeg",
        destaque: true
    },
    {
        id: 11,
        nome: "Blusa Única",
        descricao: "Blusa modelo único, tamanho único - R$3,00",
        preco: 3.00,
        categoria: "blusas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.12.jpeg",
        destaque: false
    },
    {
        id: 12,
        nome: "Blusa Moderna",
        descricao: "Blusa moderna, tamanho U - R$5,00",
        preco: 5.00,
        categoria: "blusas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.30.jpeg",
        destaque: false
    },
    {
        id: 13,
        nome: "Blusa Despojada",
        descricao: "Blusa despojada, tamanho U - R$7,00",
        preco: 7.00,
        categoria: "blusas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.13 (3).jpeg",
        destaque: false
    },
    {
        id: 14,
        nome: "Blusa com Estampa",
        descricao: "Blusa com estampa, tamanho P - R$3,00",
        preco: 3.00,
        categoria: "blusas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.11 (1).jpeg",
        destaque: false
    },
    {
        id: 15,
        nome: "Blusa Elegante",
        descricao: "Blusa elegante, tamanho G - R$5,00",
        preco: 5.00,
        categoria: "blusas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.11.jpeg",
        destaque: true
    },

    // CALÇAS
    {
        id: 16,
        nome: "Calça Jeans",
        descricao: "Calça jeans clássica, tamanho 38 - R$7,00",
        preco: 7.00,
        categoria: "calcas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.13 (2).jpeg",
        destaque: true
    },
    {
        id: 17,
        nome: "Calça Confortável",
        descricao: "Calça jeans, tamanho 40 - R$7,00",
        preco: 7.00,
        categoria: "calcas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.13 (1).jpeg",
        destaque: false
    },
    {
        id: 18,
        nome: "Calça Jeans Azul",
        descricao: "Calça jeans azul, tamanho 40 - R$10,00",
        preco: 10.00,
        categoria: "calcas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.13 (2).jpeg",
        destaque: false
    },
    {
        id: 19,
        nome: "Calça Jeans Feminina",
        descricao: "Calça jeans feminina, tamanho 42 - R$10,00",
        preco: 10.00,
        categoria: "calcas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.12.jpeg",
        destaque: true
    },
    {
        id: 20,
        nome: "Calça com Lycra",
        descricao: "Calça jeans com lycra, tamanho 38 - R$10,00",
        preco: 10.00,
        categoria: "calcas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.13 (3).jpeg",
        destaque: false
    },
    {
        id: 21,
        nome: "Calça Leque",
        descricao: "Calça leque, tamanho M - R$10,00",
        preco: 10.00,
        categoria: "calcas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.11.jpeg",
        destaque: false
    },
    {
        id: 22,
        nome: "Calça Modelagem",
        descricao: "Calça modelagem especial, tamanho 44 - R$10,00",
        preco: 10.00,
        categoria: "calcas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.13.jpeg",
        destaque: false
    },

    // SHORTS E SAIAS
    {
        id: 23,
        nome: "Short Jeans",
        descricao: "Short jeans básico, tamanho M - R$5,00",
        preco: 5.00,
        categoria: "shorts",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.12 (1).jpeg",
        destaque: true
    },
    {
        id: 24,
        nome: "Short-Saia",
        descricao: "Short-saia moderno, tamanho G - R$7,00",
        preco: 7.00,
        categoria: "shorts",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.31 (3).jpeg",
        destaque: false
    },
    {
        id: 25,
        nome: "Short Despojado",
        descricao: "Short, tamanho P - R$7,00",
        preco: 7.00,
        categoria: "shorts",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.31 (2).jpeg",
        destaque: false
    },
    {
        id: 26,
        nome: "Saia Jeans",
        descricao: "Saia jeans, tamanho G - R$7,00",
        preco: 7.00,
        categoria: "saias",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.30.jpeg",
        destaque: true
    },

    // CONJUNTOS E MACAQUINHOS
    {
        id: 27,
        nome: "Macaquinho com Capa",
        descricao: "Macaquinho com capa, tamanho P - R$5,00",
        preco: 5.00,
        categoria: "macacoes",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.13.13 (3).jpeg",
        destaque: true
    },
    {
        id: 28,
        nome: "Macação Leve",
        descricao: "Macação, tamanho U - R$5,00",
        preco: 5.00,
        categoria: "macacoes",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.08.39.jpeg",
        destaque: false
    },
    {
        id: 29,
        nome: "Macacão Moderno",
        descricao: "Macacão, tamanho G - R$7,00",
        preco: 7.00,
        categoria: "macacoes",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.13 (1).jpeg",
        destaque: false
    },
    {
        id: 30,
        nome: "Conjunto Especial",
        descricao: "Conjunto completo, tamanho P - R$7,00",
        preco: 7.00,
        categoria: "conjuntos",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.07.31 (1).jpeg",
        destaque: true
    },
    {
        id: 31,
        nome: "Top Básico",
        descricao: "Top básico, tamanho único - R$5,00",
        preco: 5.00,
        categoria: "tops",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.10.18.jpeg",
        destaque: false
    },
    {
        id: 32,
        nome: "Calça com Top",
        descricao: "Calça, tamanho único - R$7,00",
        preco: 7.00,
        categoria: "calcas",
        imagem: "/uploads/WhatsApp Image 2026-03-10 at 20.10.18.jpeg",
        destaque: false
    }
];

// Rotas
app.get('/', (req, res) => {
    res.json({ mensagem: "API Bazar Esperança - Roupas da Nide Eren" });
});

// Listar todos produtos
app.get('/api/produtos', (req, res) => {
    res.json(produtos);
});

// Produtos em destaque
app.get('/api/produtos/destaque', (req, res) => {
    const destaques = produtos.filter(p => p.destaque);
    res.json(destaques);
});

// Buscar por categoria
app.get('/api/categoria/:categoria', (req, res) => {
    const filtrados = produtos.filter(p => p.categoria === req.params.categoria);
    res.json(filtrados);
});

// Contato WhatsApp
app.post('/api/contato', (req, res) => {
    const { nome, produtoId, mensagem } = req.body;
    const produto = produtos.find(p => p.id === produtoId);
    
    // Número da Nide Eren (mãe)
    const numeroWhatsApp = "5571981330299";
    const texto = `Olá! Meu nome é ${nome}. Tenho interesse no produto: ${produto?.nome || 'Consulta'}. ${mensagem}`;
    const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;
    
    res.json({ sucesso: true, link: linkWhatsApp });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Bazar Esperança rodando em http://localhost:${PORT}`);
    console.log(`📸 Total de produtos: ${produtos.length}`);
});