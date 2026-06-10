const posts = [
  {
    astronaut: "Maya Torres",
    mission: "ISS • Janela Cupola",
    category: "ISS",
    location: "Órbita baixa da Terra • 408 km",
    image: "🌎",
    badge: "🛰 ISS",
    title: "Amanhecer sobre o Atlântico",
    text: "Registro da transição entre noite e dia. A curvatura da Terra aparece com uma faixa azul intensa da atmosfera.",
    likes: 1248,
    comments: [
      ["Ana", "Essa imagem parece cinema, mas é ciência pura."],
      ["Carlos", "A atmosfera vista assim dá outra noção de preservação."],
      ["Julia", "Ótimo registro para conectar espaço e ODS 13."]
    ],
    shares: 42
  },
  {
    astronaut: "Kenji Sato",
    mission: "Aurora-7",
    category: "Aurora-7",
    location: "Passagem sobre a Amazônia",
    image: "🌱",
    badge: "🚀 Aurora-7",
    title: "Alerta de vegetação",
    text: "Sensores simulados detectaram queda no índice de vegetação em uma área monitorada. Conteúdo conectado ao ODS 13.",
    likes: 913,
    comments: [
      ["Lia", "Esse tipo de alerta ajudaria muito comunidades locais."],
      ["Rafael", "Boa conexão entre dados satelitais e ação climática."],
      ["Noah", "Perfeito para monitoramento ambiental colaborativo."]
    ],
    shares: 105
  },
  {
    astronaut: "Lina Okafor",
    mission: "Base Lunar Artemis",
    category: "Artemis",
    location: "Polo Sul Lunar",
    image: "🌕",
    badge: "🌕 Artemis",
    title: "Diário da base lunar",
    text: "Equipe relata avanços em comunicação, energia e vida em ambiente extremo para futuras comunidades fora da Terra.",
    likes: 1710,
    comments: [
      ["Marina", "A parte de habitação lunar ficou muito interessante."],
      ["Theo", "Isso parece uma rede social do futuro."],
      ["Bia", "Gostei da ideia de transformar missão em narrativa."]
    ],
    shares: 77
  },
  {
    astronaut: "Noah Silva",
    mission: "Voo Suborbital Atlas",
    category: "Ambiental",
    location: "Estratosfera • rota turística simulada",
    image: "🚀",
    badge: "🧭 Experiência",
    title: "Turismo com propósito",
    text: "Turistas espaciais registram fotos, rota e relatos, criando uma camada educativa sobre a Terra vista de cima.",
    likes: 602,
    comments: [
      ["Gabi", "Turismo espacial com educação ambiental faz muito sentido."],
      ["Pedro", "A experiência ficaria incrível em uma plataforma real."]
    ],
    shares: 31
  }
];

const profiles = [
  {
    name: "Maya Torres",
    avatar: "👩‍🚀",
    country: "Brasil / México",
    mission: "ISS Horizonte",
    specialty: "Fotografia orbital e comunicação científica",
    posts: "18 publicações"
  },
  {
    name: "Kenji Sato",
    avatar: "🛰️",
    country: "Japão",
    mission: "Satélite Aurora-7",
    specialty: "Sensoriamento remoto e clima",
    posts: "12 publicações"
  },
  {
    name: "Lina Okafor",
    avatar: "🌕",
    country: "Nigéria",
    mission: "Base Lunar Artemis",
    specialty: "Habitação lunar e biotecnologia",
    posts: "21 publicações"
  },
  {
    name: "Noah Silva",
    avatar: "🚀",
    country: "Brasil",
    mission: "Voo Suborbital Atlas",
    specialty: "Turismo espacial e experiência do usuário",
    posts: "9 publicações"
  },
  {
    name: "Aisha Rahman",
    avatar: "📡",
    country: "Índia",
    mission: "Rede Orbital Gaia",
    specialty: "Conectividade via satélite e inclusão digital",
    posts: "15 publicações"
  },
  {
    name: "Elena Petrova",
    avatar: "❄️",
    country: "Ucrânia",
    mission: "CryoWatch",
    specialty: "Monitoramento de geleiras e clima extremo",
    posts: "11 publicações"
  }
];

const gallery = [
  {
    icon: "🌊",
    title: "Oceanos em movimento",
    caption: "Correntes oceânicas e formações de nuvens vistas de uma perspectiva orbital."
  },
  {
    icon: "🏙️",
    title: "Cidades iluminadas",
    caption: "A expansão urbana pode ser analisada por imagens noturnas e dados de sensoriamento."
  },
  {
    icon: "🔥",
    title: "Focos de calor",
    caption: "Dados satelitais podem apoiar a identificação de queimadas e alertas ambientais."
  },
  {
    icon: "❄️",
    title: "Geleiras em mudança",
    caption: "Monitoramento visual ajuda a comunicar os impactos das mudanças climáticas."
  },
  {
    icon: "🌾",
    title: "Agricultura sustentável",
    caption: "Índices de vegetação apoiam decisões no agronegócio e no uso responsável do solo."
  },
  {
    icon: "📡",
    title: "Conexão remota",
    caption: "Satélites permitem comunicação em regiões sem infraestrutura terrestre."
  }
];

const missions = [
  {
    date: "2031",
    title: "Primeira comunidade ativa no OrbitLink",
    text: "Astronautas e usuários terrestres passam a compartilhar registros de missão em tempo real simulado."
  },
  {
    date: "2032",
    title: "Monitoramento ambiental colaborativo",
    text: "A plataforma é adaptada para alertas de enchentes, queimadas e mudanças de vegetação."
  },
  {
    date: "2034",
    title: "Rede lunar de experiências",
    text: "Perfis de habitantes da base lunar documentam rotina, descobertas e desafios da vida fora da Terra."
  },
  {
    date: "2035",
    title: "Comunidades remotas conectadas",
    text: "A tecnologia passa a inspirar redes locais com conectividade via satélite e jornalismo cidadão."
  }
];

const tracking = [
  ["ISS", "408 km • órbita baixa • canal aberto"],
  ["Base Lunar Artemis", "Polo Sul Lunar • status estável"],
  ["Satélite Aurora-7", "Sensoriamento climático • ativo"],
  ["Alerta Amazônia", "Monitoramento ambiental • ODS 13"]
];

let activePostFilter = "todos";
let postSearchTerm = "";
let profileSearchTerm = "";

function formatNumber(number) {
  return new Intl.NumberFormat("pt-BR").format(number);
}

function normalizeText(text) {
  return String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function getFilteredPosts() {
  return posts
    .map((post, index) => ({ ...post, originalIndex: index }))
    .filter(post => {
      const matchesFilter = activePostFilter === "todos" || post.category === activePostFilter;
      const searchable = normalizeText(`${post.astronaut} ${post.mission} ${post.location} ${post.title} ${post.text}`);
      const matchesSearch = searchable.includes(normalizeText(postSearchTerm));
      return matchesFilter && matchesSearch;
    });
}

function renderPosts() {
  const container = document.querySelector("#postsContainer");
  const info = document.querySelector("#postResultsInfo");
  const filteredPosts = getFilteredPosts();

  info.textContent = `${filteredPosts.length} publicação(ões) encontrada(s).`;

  if (!filteredPosts.length) {
    container.innerHTML = `
      <article class="glass-card no-results">
        <h3>Nenhum registro encontrado</h3>
        <p>Tente buscar por ISS, Artemis, Aurora-7, clima, Amazônia ou o nome de um astronauta.</p>
      </article>
    `;
    return;
  }

  container.innerHTML = filteredPosts.map((post) => `
    <article class="post-card reveal in-view">
      <div class="post-media" aria-hidden="true">${post.image}</div>
      <div class="post-body">
        <span class="mission-badge">${post.badge}</span>
        <span class="post-meta">${post.mission}</span>
        <h3>${post.title}</h3>
        <p>${post.text}</p>
        <p><strong>${post.astronaut}</strong><br><small>${post.location}</small></p>
        <div class="post-actions" aria-label="Interações da publicação">
          <button class="action-btn like-btn" data-index="${post.originalIndex}">♡ ${formatNumber(post.likes)}</button>
          <button class="action-btn comment-btn" data-index="${post.originalIndex}" aria-expanded="false">💬 ${formatNumber(post.comments.length)}</button>
          <button class="action-btn">↗ ${formatNumber(post.shares)}</button>
        </div>
        <div class="comments-panel" id="comments-${post.originalIndex}" aria-live="polite">
          ${post.comments.map(([author, text]) => `
            <div class="comment">
              <strong>${author}</strong>
              <p>${text}</p>
            </div>
          `).join("")}
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".like-btn").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      posts[index].likes += 1;
      button.textContent = `♥ ${formatNumber(posts[index].likes)}`;
      button.setAttribute("aria-label", "Publicação curtida");
    });
  });

  document.querySelectorAll(".comment-btn").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      const panel = document.querySelector(`#comments-${index}`);
      const isOpen = panel.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

function renderProfiles() {
  const container = document.querySelector("#profilesContainer");
  const info = document.querySelector("#profileResultsInfo");

  const filteredProfiles = profiles.filter(profile => {
    const searchable = normalizeText(`${profile.name} ${profile.country} ${profile.mission} ${profile.specialty}`);
    return searchable.includes(normalizeText(profileSearchTerm));
  });

  info.textContent = `${filteredProfiles.length} perfil(is) encontrado(s).`;

  if (!filteredProfiles.length) {
    container.innerHTML = `
      <article class="glass-card no-results">
        <h3>Nenhum perfil encontrado</h3>
        <p>Tente buscar por missão, país, especialidade ou nome do astronauta.</p>
      </article>
    `;
    return;
  }

  container.innerHTML = filteredProfiles.map(profile => `
    <article class="profile-card reveal in-view">
      <div class="profile-avatar" aria-hidden="true">${profile.avatar}</div>
      <h3>${profile.name}</h3>
      <p><strong>Missão:</strong> ${profile.mission}</p>
      <p><strong>País:</strong> ${profile.country}</p>
      <p>${profile.specialty}</p>
      <span class="badge">${profile.posts}</span>
    </article>
  `).join("");
}

function renderGallery() {
  const container = document.querySelector("#galleryContainer");
  container.innerHTML = gallery.map(item => `
    <article class="gallery-card">
      <div class="gallery-image" aria-hidden="true">${item.icon}</div>
      <div>
        <h3>${item.title}</h3>
        <p>${item.caption}</p>
      </div>
    </article>
  `).join("");
}

function renderTimeline() {
  const container = document.querySelector("#timelineContainer");
  container.innerHTML = missions.map(item => `
    <article class="timeline-item">
      <div class="timeline-card">
        <span class="post-meta">${item.date}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    </article>
  `).join("");
}

function renderTracking() {
  const container = document.querySelector("#trackingList");
  container.innerHTML = tracking.map(([name, status]) => `
    <li><strong>${name}</strong><br><span>${status}</span></li>
  `).join("");
}

function setupMenu() {
  const toggle = document.querySelector("#menuToggle");
  const menu = document.querySelector("#menu");

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupSimulatedPost() {
  const button = document.querySelector("#simulatePostBtn");
  button.addEventListener("click", () => {
    posts.unshift({
      astronaut: "OrbitLink AI",
      mission: "Simulação em tempo real",
      category: "Ambiental",
      location: "Órbita polar simulada",
      image: "✨",
      badge: "✨ Simulação",
      title: "Novo registro orbital criado",
      text: "Este post demonstra como a plataforma pode receber novos relatos com imagem, localização, comentários e interação.",
      likes: 0,
      comments: [
        ["OrbitLink", "Publicação criada com dados simulados para fins acadêmicos."],
        ["Equipe Terra", "Registro recebido com sucesso."]
      ],
      shares: 0
    });
    activePostFilter = "todos";
    postSearchTerm = "";
    document.querySelector("#postSearch").value = "";
    document.querySelectorAll(".chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "todos"));
    renderPosts();
    document.querySelector("#postsContainer").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function setupFilters() {
  const postSearch = document.querySelector("#postSearch");
  postSearch.addEventListener("input", event => {
    postSearchTerm = event.target.value;
    renderPosts();
  });

  document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      activePostFilter = chip.dataset.filter;
      document.querySelectorAll(".chip").forEach(item => item.classList.remove("active"));
      chip.classList.add("active");
      renderPosts();
    });
  });

  const profileSearch = document.querySelector("#profileSearch");
  profileSearch.addEventListener("input", event => {
    profileSearchTerm = event.target.value;
    renderProfiles();
  });
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    let current = 0;
    const increment = Math.max(1, Math.ceil(target / 45));
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      counter.textContent = formatNumber(current);
    }, 24);
  });
}

function setupRevealAnimation() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  elements.forEach(element => observer.observe(element));
}

renderPosts();
renderProfiles();
renderGallery();
renderTimeline();
renderTracking();
setupMenu();
setupSimulatedPost();
setupFilters();
setupCounters();
setupRevealAnimation();
