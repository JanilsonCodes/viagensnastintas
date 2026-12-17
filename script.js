// Configuração central
const WHATSAPP_NUMBER = "2389578445"; // Formato internacional, sem + nem espaços
const CONTACT_EMAIL = ""; // Opcional: inserir email oficial

const artWorks = [
    ["Memória Atlântica", "Identidade", "Uma composição visual inspirada na relação entre ilha, memória e identidade.", "photo-1541961017774-22349e4a1262", 340],
    ["Rostos de Terra", "Retratos", "Estudo demonstrativo de expressão e presença humana.", "photo-1579783902614-a3fb3927b6a5", 420],
    ["Maré de Dentro", "Mar", "Uma interpretação abstrata do movimento do oceano.", "photo-1577083552431-6e5fd01aa342", 360],
    ["Raízes", "Tradição", "Referências visuais à herança cultural e às tradições.", "photo-1578301978693-85fa9c0320b9", 480],
    ["Cor em Movimento", "Abstrato", "Formas e cores em diálogo numa composição contemporânea.", "photo-1549490349-8643362247b5", 390],
    ["Ilha Verde", "Natureza", "Paisagem e natureza numa leitura artística livre.", "photo-1579783901586-d88db74b4fe4", 300],
    ["A Voz do Silêncio", "Retratos", "Retrato artístico demonstrativo de carácter intimista.", "photo-1577083552431-6e5fd01aa342", 450],
    ["Horizonte", "Mar", "O encontro entre céu, água e horizonte.", "photo-1579783902614-a3fb3927b6a5", 520],
    ["Ritmo das Ilhas", "Identidade", "Uma celebração visual da diversidade insular.", "photo-1541961017774-22349e4a1262", 380],
    ["Terra e Sal", "Natureza", "Texturas naturais e tons orgânicos.", "photo-1578301978693-85fa9c0320b9", 310],
    ["Mulher de Luz", "Retratos", "Uma imagem de força e delicadeza.", "photo-1544005313-94ddf0286df2", 560],
    ["Oceano Vivo", "Mar", "Camadas de azul e movimento inspiradas no mar.", "photo-1549490349-8643362247b5", 430],
    ["Festa de Cores", "Tradição", "Composição demonstrativa inspirada na celebração.", "photo-1577083552431-6e5fd01aa342", 390],
    ["Geometria Solar", "Abstrato", "Formas geométricas e contrastes quentes.", "photo-1541961017774-22349e4a1262", 350],
    ["Jardim Interior", "Natureza", "Uma paisagem imaginada em tons vivos.", "photo-1579783901586-d88db74b4fe4", 410],
    ["Pele de Ilha", "Identidade", "Estudo de cores, pertença e identidade.", "photo-1579783902614-a3fb3927b6a5", 470],
    ["Retrato em Terra", "Retratos", "Retrato demonstrativo com paleta quente.", "photo-1544005313-94ddf0286df2", 500],
    ["Azul Profundo", "Mar", "Uma composição visual inspirada no Atlântico.", "photo-1549490349-8643362247b5", 330],
    ["Raiz e Futuro", "Tradição", "Tradição e contemporaneidade em diálogo.", "photo-1578301978693-85fa9c0320b9", 440],
    ["Florescer", "Natureza", "Cor, forma e natureza numa só expressão.", "photo-1577083552431-6e5fd01aa342", 370]
];
const artImage = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
const gallery = document.getElementById("artGallery");
const filters = document.getElementById("galleryFilters");
let activeGalleryFilter = "Todas";

function renderGallery() {
    const term = (document.getElementById("artSearch").value || "").toLowerCase();
    const list = artWorks.filter(a => (activeGalleryFilter === "Todas" || a[1] === activeGalleryFilter) && (a[0] + " " + a[1] + " " + a[2]).toLowerCase().includes(term));
    gallery.innerHTML = list.length ? list.map((a, i) => `<article class="art-item" data-index="${artWorks.indexOf(a)}"><img loading="lazy" src="${artImage(a[3])}" alt="${a[0]}" style="height:${[260, 330, 390, 300, 350][i % 5]}px"><div class="art-meta"><div><h3>${a[0]}</h3><p>${a[1]} · Exemplo</p></div><span class="art-status">Consultar ↗</span></div></article>`).join("") : `<div class="empty-state">Não encontrámos obras com esse termo.</div>`;
}
renderGallery();
filters.addEventListener("click", e => { const b = e.target.closest("button[data-filter]"); if (!b) return; activeGalleryFilter = b.dataset.filter; filters.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === b)); renderGallery() });
document.getElementById("artSearch").addEventListener("input", renderGallery);
gallery.addEventListener("click", e => { const card = e.target.closest(".art-item"); if (!card) return; const a = artWorks[Number(card.dataset.index)]; openArt(a) });

const artModal = document.getElementById("artModal");
function openArt(a) {
    document.getElementById("modalImage").src = artImage(a[3]).replace("w=900", "w=1400");
    document.getElementById("modalImage").alt = a[0];
    document.getElementById("modalCategory").textContent = a[1] + " · OBRA DEMONSTRATIVA";
    document.getElementById("modalTitle").textContent = a[0];
    document.getElementById("modalDescription").textContent = a[2];
    document.getElementById("modalRequest").onclick = e => { e.preventDefault(); closeModal(artModal); openRequest("personalizada", `Interesse na obra demonstrativa: ${a[0]}`) };
    openModal(artModal);
}
const shopItems = artWorks.slice(0, 8).map((a, i) => ({ name: a[0], category: a[1], size: ["40 × 50 cm", "50 × 70 cm", "30 × 40 cm"][i % 3], price: ["Sob consulta", "12.000$00", "Sob consulta", "18.000$00"][i % 4], status: i % 3 === 0 ? "Sob consulta" : "Disponível", img: a[3] }));
let shopFilter = "Todas";
function renderShop() {
    const term = document.getElementById("shopSearch").value.toLowerCase();
    const items = shopItems.filter(x => (shopFilter === "Todas" || x.status === shopFilter) && (x.name + " " + x.category).toLowerCase().includes(term));
    document.getElementById("shopGrid").innerHTML = items.map(x => `<article class="shop-item"><img loading="lazy" src="${artImage(x.img)}" alt="${x.name}"><h3>${x.name}</h3><p>${x.size} · ${x.category}</p><div class="shop-bottom"><strong>${x.price}</strong><button data-shop="${x.name}">Consultar ↗</button></div></article>`).join("") || `<div class="empty-state">Nenhuma obra encontrada.</div>`;
}
renderShop();
document.getElementById("shopFilters").addEventListener("click", e => { const b = e.target.closest("button[data-filter]"); if (!b) return; shopFilter = b.dataset.filter; document.querySelectorAll("#shopFilters button").forEach(x => x.classList.toggle("active", x === b)); renderShop() });
document.getElementById("shopSearch").addEventListener("input", renderShop);
document.getElementById("shopGrid").addEventListener("click", e => { const b = e.target.closest("[data-shop]"); if (b) openRequest("personalizada", `Tenho interesse na obra: ${b.dataset.shop}`) });

const requestModal = document.getElementById("requestModal"), fields = document.getElementById("dynamicFields");
const commonName = () => field("Nome completo", "nome", "text", true);
const phone = () => field("Telefone / WhatsApp", "telefone", "tel", true);
const email = () => field("Email", "email", "email", false);
const field = (label, name, type = "text", required = false, full = false, extra = "") => `<div class="field ${full ? "full" : ""}"><label for="${name}">${label}${required ? " *" : ""}</label><input id="${name}" name="${name}" type="${type}" ${required ? "required" : ""} ${extra}></div>`;
const selectField = (label, name, opts, required = true, full = false) => `<div class="field ${full ? "full" : ""}"><label for="${name}">${label}${required ? " *" : ""}</label><select id="${name}" name="${name}" ${required ? "required" : ""}><option value="">Selecionar...</option>${opts.map(o => `<option>${o}</option>`).join("")}</select></div>`;
const textarea = (label, name, full = true) => `<div class="field ${full ? "full" : ""}"><label for="${name}">${label}</label><textarea id="${name}" name="${name}"></textarea></div>`;
const upload = (label, name, multiple = false) => `<div class="field full"><label for="${name}">${label} (opcional)</label><input id="${name}" name="${name}" type="file" accept="image/*" ${multiple ? "multiple" : ""}><div class="upload-preview" id="${name}Preview"></div></div>`;
let currentKind = "personalizada", prefill = "";
function openRequest(kind = "personalizada", prefillText = "") {
    currentKind = kind; prefill = prefillText;
    const config = {
        retrato: { title: "Quero ser pintado.", intro: "Marca o teu interesse numa sessão de retrato presencial.", html: commonName() + phone() + email() + field("Data pretendida", "data", "date") + field("Localização", "localizacao") + selectField("Tipo de retrato", "tipo_retrato", ["Individual", "Casal", "Família", "Grupo"]) + selectField("Número de pessoas", "pessoas", ["1", "2", "3", "4", "5 ou mais"]) + textarea("Observações", "observacoes") + upload("Fotografia de referência", "referencia") },
        personalizada: { title: "Uma pintura única.", intro: "Partilha a tua ideia para uma obra criada especialmente para ti.", html: commonName() + phone() + email() + selectField("Tipo de pintura", "tipo_pintura", ["Retrato", "Paisagem", "Abstrata", "Cultural / temática", "Decorativa", "Outra"]) + selectField("Dimensão pretendida", "dimensao", ["Pequena", "Média", "Grande", "A combinar"]) + selectField("Estilo artístico", "estilo", ["Realista", "Abstrato", "Contemporâneo", "Livre / sugestão do artista"]) + textarea("Descreve a tua ideia", "ideia") + field("Prazo pretendido", "prazo", "text", false) + upload("Fotografia ou referência", "referencia") },
        visita: { title: "Vamos ao teu espaço.", intro: "Solicita uma visita para avaliar uma pintura em casa, empresa ou evento.", html: commonName() + phone() + field("Localização", "localizacao", "text", true) + selectField("Tipo de espaço", "espaco", ["Casa", "Empresa", "Restaurante / hotel", "Evento", "Outro"]) + selectField("Tipo de pintura", "tipo_pintura", ["Mural interior", "Mural exterior / fachada", "Pintura decorativa", "Pintura ao vivo", "Outro"]) + field("Data pretendida", "data", "date") + upload("Fotografias do espaço", "referencia", true) + textarea("Descrição do trabalho", "descricao") }
    };
    const c = config[kind]; document.getElementById("requestTitle").innerHTML = c.title.replace(/(pintado|única|espaço)/i, "<em>$1</em>");
    document.getElementById("requestIntro").textContent = c.intro; fields.innerHTML = c.html;
    if (prefillText) { const obs = fields.querySelector("textarea"); if (obs) obs.value = prefillText }
    const file = fields.querySelector('input[type="file"]'); if (file) file.addEventListener("change", () => previewFiles(file));
    openModal(requestModal);
}
function previewFiles(input) { const holder = document.getElementById(input.id + "Preview"); holder.innerHTML = "";[...input.files].slice(0, 5).forEach(f => { const img = document.createElement("img"); img.className = "preview"; img.alt = "Pré-visualização"; img.src = URL.createObjectURL(f); holder.appendChild(img) }) }
function openModal(el) { el.classList.add("open"); el.setAttribute("aria-hidden", "false"); document.body.classList.add("modal-open") }
function closeModal(el) { el.classList.remove("open"); el.setAttribute("aria-hidden", "true"); if (!document.querySelector(".modal.open")) document.body.classList.remove("modal-open") }
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => closeModal(b.dataset.close === "art" ? artModal : requestModal)));
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(artModal); closeModal(requestModal) } });
document.querySelectorAll(".custom-option").forEach(b => b.addEventListener("click", () => openRequest(b.dataset.kind)));
document.getElementById("floatingCta").addEventListener("click", () => openRequest("personalizada"));
document.querySelectorAll("[data-experience]").forEach(b => b.addEventListener("click", () => openRequest("visita", `Experiência pretendida: ${b.dataset.experience}`)));

document.getElementById("requestForm").addEventListener("submit", e => {
    e.preventDefault(); const form = e.currentTarget; if (!form.reportValidity()) return;
    const data = new FormData(form); const lines = ["Olá! Gostaria de fazer um pedido à Viagens nas Tintas.", "", "Tipo de pedido: " + ({ retrato: "Sessão de retrato presencial", personalizada: "Pintura personalizada", visita: "Visita / pintura num espaço" }[currentKind])];
    for (const [k, v] of data.entries()) { if (v instanceof File) { if (v.name) lines.push("Ficheiro selecionado: " + v.name + " (anexar manualmente no WhatsApp)") } else if (v.trim()) lines.push(`${labelFor(k)}: ${v}`) }
    if (CONTACT_EMAIL) lines.push("Email de contacto da marca: " + CONTACT_EMAIL);
    lines.push("", "Compreendo que este pedido fica sujeito à análise e confirmação do artista.");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener"); closeModal(requestModal); form.reset();
});
function labelFor(k) { const el = document.querySelector(`[name="${k}"]`); const l = el?.closest(".field")?.querySelector("label")?.textContent; return l?.replace(" *", "") || k }

const menuBtn = document.querySelector(".menu-toggle"), nav = document.querySelector(".main-nav");
menuBtn.addEventListener("click", () => { const open = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", String(open)) });
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false") }));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => toTop.classList.toggle("visible", window.scrollY > 600), { passive: true });
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("in-view"); observer.unobserve(entry.target) } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Fallback visual para imagens indisponíveis: mantém a composição sem imagem quebrada.
document.addEventListener("error", e => { if (e.target.tagName === "IMG") { e.target.style.background = "#c9b9a5"; e.target.style.minHeight = e.target.style.minHeight || "120px"; e.target.alt = e.target.alt + " — imagem indisponível" } }, true);
