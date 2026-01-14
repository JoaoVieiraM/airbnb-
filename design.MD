# Design Spec: Landing Page "Casa de Campo Mairiporã"
**Estilo Visual:** Organic Modern / Minimalismo Premium
**Atmosfera:** Acolhedora, Sofisticada, Natural e Serena.

---

## 1. Paleta de Cores e Materiais
A identidade visual foge do dourado brilhante e aposta em tons terrosos e texturas naturais.

* **Cor Primária (Ação/Destaque):** Bronze Mate / Marrom Argila.
    * *Referência Visual:* Botões de ação e ícones.
    * *Hex Aproximado:* `#967448` ou `#A88B60`.
* **Cor de Texto Principal:** Off-Black / Cinza Carvão.
    * *Uso:* Títulos em fundo claro.
    * *Hex Aproximado:* `#2D2D2D`.
* **Cor de Texto Secundária:** Branco Puro `#FFFFFF` (para sobreposição em fotos) e Marrom Café (para subtítulos).
* **Fundos (Backgrounds):**
    * *Hero:* Imagem Full-screen.
    * *Seções de Conteúdo:* Off-white texturizado (papel/linho) e Bege Areia Suave (`#F2F0EB`).
* **Material de Interface:** "Glassmorphism" (Vidro fosco) para o widget de reserva.

---

## 2. Detalhamento por Seção

### 2.1. Seção Hero (Capa)
*Ref: Imagem de capa com piscina e widget*

* **Background:** Imagem fotográfica de alta resolução ocupando 100% da largura e altura da viewport (100vh). Mostra a fachada de madeira, piscina azul e palmeiras em dia ensolarado.
* **Tipografia Central:**
    * **Título (H1):** "Sua Casa de Campo em Mairiporã". Fonte Sans-serif, Bold, Cor Branca, com sombra suave (drop-shadow) para contraste. Alinhamento centralizado.
    * **Subtítulo:** "Lazer, Esporte e Natureza". Fonte Sans-serif, Medium, Cor Branca, tamanho menor.
* **Elemento Chave: Widget de Reserva (Glassmorphism)**
    * **Container:** Retângulo com bordas arredondadas (radius 16px). Fundo translúcido com efeito de desfoque (blur) e borda fina branca semitransparente (1px).
    * **Campos (Inputs):** 4 campos dispostos horizontalmente (Check-in, Check-out, Hóspedes, Quartos). Fundo dos campos levemente mais escuro que o vidro, ícones de linha fina na esquerda.
    * **Botão de Ação (CTA):**
        * **Texto:** "VER DISPONIBILIDADE".
        * **Formato:** Pílula alongada (Full width dentro do container).
        * **Estilo:** Preenchimento sólido na cor **Bronze Mate**. Texto branco, uppercase, peso Bold. Sem borda.

### 2.2. Seção "O Espaço" (Galeria Conceitual)
*Ref: Grid de imagens com texturas*

* **Background:** Textura de papel reciclado ou linho muito suave (Off-white/Creme).
* **Título (H2):** "O Espaço". Alinhado à esquerda, cor preta/carvão, fonte simples e limpa.
* **Layout (Grid Bento):**
    * Disposição assimétrica de imagens (Bento Grid ou Masonry).
    * As imagens não tocam as bordas da tela; há um respiro generoso (padding).
* **Estilo das Imagens:**
    * **Bordas:** Arredondamento suave (radius 12px a 16px).
    * **Conteúdo:** Foco em texturas e detalhes macro para evocar sensações:
        * Detalhe da madeira envernizada da fachada.
        * Close-up na água da piscina (azul cristalino).
        * Vegetação tropical (folhas verdes).
        * Textura do piso de pedra e deck de madeira.
        * Ângulo da arquitetura (vidro e madeira).

### 2.3. Seção Atividades Esportivas
*Ref: Cards de Tênis e Beach Tennis*

* **Background:** Cinza muito claro (`#F8F8F8`) para diferenciar da seção anterior.
* **Título (H2):** "Sports & Activities".
* **Layout:** 3 Cards verticais alinhados horizontalmente.
* **Design do Card:**
    * **Formato:** Retangular vertical com bordas arredondadas (radius 12px).
    * **Fundo do Card:** Branco puro (`#FFFFFF`) com sombra projetada difusa (box-shadow suave).
    * **Imagem:** Ocupa os 80% superiores do card. Fotografia real do esporte.
    * **Label (Legenda):** Texto centralizado na parte inferior (fundo branco).
    * **Tipografia:** Sans-serif, cor preta, peso Regular/Medium.
* **Conteúdo dos Cards:**
    1.  **Beach Tennis:** Imagem de rede e raquetes na areia.
    2.  **Pickleball:** Imagem da quadra azul/verde.
    3.  **Tênis:** Close em raquete e bola com fundo verde.

### 2.4. Seção Ficha Técnica (Ícones)
*Ref: Ícones lineares bronze*

* **Background:** Branco puro (para limpeza visual).
* **Layout:** Linha horizontal única, centralizada. Espaçamento amplo entre os itens.
* **Estilo dos Ícones:**
    * **Traço:** Line art (apenas contorno), espessura média constante.
    * **Cor:** Gradiente ou tom sólido de **Cobre/Bronze**.
    * **Formas:** Geometria simples e elegante.
* **Itens e Legendas:**
    1.  Ícone de Casa → Texto: "500m²"
    2.  Ícone de Cama de perfil → Texto: "20 Camas"
    3.  Ícone de Porta → Texto: "5 Quartos"
    4.  Ícone de Chuveiro → Texto: "8 Banheiros"
* **Tipografia:** Fonte Serifada (ex: Playfair Display ou similar) para os números, conferindo elegância clássica. Cor preta.

### 2.5. Seção Conexão (Reserva & Social)
*Ref: Cards Booking & Socials*

* **Background:** Bege Areia (`#EBE7E0`) – um tom mais quente e escuro que o off-white, criando uma quebra visual para o rodapé.
* **Título (H2):** "Booking & Socials". Cor Bronze Mate, centralizado.
* **Layout:** Dois "Cards Gigantes" lado a lado.
* **Design dos Cards:**
    * **Forma:** Quadrados com cantos arredondados suaves. Fundo Branco.
    * **Sombra:** Drop-shadow suave para destacar do fundo bege.
* **Conteúdo Card Esquerdo (Airbnb):**
    * Ícone: Logo do Airbnb (traço bronze).
    * Título: "Reserve com Segurança".
    * Botão: Retangular arredondado, fundo **Bronze Mate**, texto branco: "Ver no Airbnb".
* **Conteúdo Card Direito (Instagram):**
    * Ícone: Logo do Instagram (traço bronze).
    * Título: "Veja mais Fotos e Vídeos".
    * Botão: Retangular arredondado, fundo **Bronze Mate**, texto branco: "Seguir no Instagram".

---

## 3. Rodapé (Footer)
*(Inferido para completude do design minimalista)*

* **Background:** Faixa estreita em cor sólida. Tom: Marrom Escuro/Café ou Cinza Chumbo Quente.
* **Conteúdo:**
    * Texto de Copyright simples e pequeno (Cor branca ou cinza claro).
    * Links de texto simples: "Localização" | "Contato" (sem botões, apenas texto linkado).