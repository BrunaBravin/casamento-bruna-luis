/**
 * Home — Página única do convite de casamento medieval
 * 
 * Design: "Jardim de Rosas Encantado"
 * - Fundo escuro com textura de pergaminho
 * - Roseiras como molduras e divisores
 * - Transição para neve na seção do Chile
 * - Fontes: MedievalSharp (títulos), Caudex (corpo), Cinzel Decorative (display)
 * - Cores: Borgonha #900020, Marrom #4b280a, Verde #0a5c0a, Dourado #c9a84c
 */
import { useGuestName } from "@/hooks/useGuestName";
import { useScrollSection } from "@/hooks/useScrollSection";
import FadeInSection from "@/components/FadeInSection";
import OrnamentDivider from "@/components/OrnamentDivider";
import SnowEffect from "@/components/SnowEffect";
import PetalEffect from "@/components/PetalEffect";
import { useMemo } from "react";

// CDN image URLs
const IMAGES = {
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/310519663175910967/Euv9rk4StupxzCXQcnDcWP/hero-roses-dark-ih6D6gZYwWrU4adxvufoHo.webp",
  frame: "https://d2xsxph8kpxj0f.cloudfront.net/310519663175910967/Euv9rk4StupxzCXQcnDcWP/ornate-frame-BQDGK2WKpmD7rzYqosKXbk.webp",
  chile: "https://d2xsxph8kpxj0f.cloudfront.net/310519663175910967/Euv9rk4StupxzCXQcnDcWP/chile-snow-mountains-MzLyumSAh8jHF32ejPQcQp.webp",
  parchment: "https://d2xsxph8kpxj0f.cloudfront.net/310519663175910967/Euv9rk4StupxzCXQcnDcWP/parchment-texture-jZHwunH9uWm3ncmxKokVq3.webp",
  transition: "https://d2xsxph8kpxj0f.cloudfront.net/310519663175910967/Euv9rk4StupxzCXQcnDcWP/snow-transition-3GGT9zPEQMrxmoh7D2aATX.webp",
};

const SECTION_IDS = ["hero", "casal", "historia", "vestimenta", "transicao", "presente", "pix"];

export default function Home( ) {
  const guestName = useGuestName();
  const activeSection = useScrollSection(SECTION_IDS);

  const showSnow = useMemo(() => {
    const snowSections = ["transicao", "presente", "pix"];
    return snowSections.includes(activeSection);
  }, [activeSection]);

  const showPetals = useMemo(() => {
    const petalSections = ["hero", "casal", "historia", "vestimenta"];
    return petalSections.includes(activeSection);
  }, [activeSection]);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Particle effects */}
      {showPetals && <PetalEffect />}
      {showSnow && <SnowEffect />}

      {/* ============================================ */}
      {/* HERO SECTION — Boas-vindas ao convidado */}
      {/* ============================================ */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(26,15,5,0.4), rgba(26,15,5,0.85)), url(${IMAGES.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <FadeInSection>
            <p
              className="text-lg tracking-[0.3em] uppercase mb-6"
              style={{ fontFamily: "'Cinzel', serif", color: "#c9a84c" }}
            >
              Vos Convidamos
            </p>
          </FadeInSection>

          <FadeInSection delay={0.3}>
            <h1
              className="text-4xl md:text-6xl lg:text-7xl mb-8 leading-tight"
              style={{ fontFamily: "'MedievalSharp', cursive", color: "#e8d5a3" }}
            >
              Saudações, {guestName}
            </h1>
          </FadeInSection>

          <FadeInSection delay={0.6}>
            <div
              className="w-24 h-[1px] mx-auto mb-8"
              style={{ background: "linear-gradient(to right, transparent, #c9a84c, transparent)" }}
            />
          </FadeInSection>

          <FadeInSection delay={0.8}>
            <p
              className="text-lg md:text-xl leading-relaxed"
              style={{ fontFamily: "'Caudex', serif", color: "#d4c4a0" }}
            >
              Seja bem-aventurado por adentrar estas páginas, pois aqui jazem
              as instruções sagradas para a celebração de nossa união. Que vossa
              presença honre este enlace tal qual a mais bela rosa adorna o jardim.
            </p>
          </FadeInSection>

          <FadeInSection delay={1.1}>
            <div className="mt-12">
              <a
                href="#casal"
                className="inline-block px-8 py-3 border transition-all duration-500 hover:scale-105"
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "#c9a84c",
                  borderColor: "#c9a84c44",
                  letterSpacing: "0.15em",
                  fontSize: "0.85rem",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#c9a84c";
                  e.currentTarget.style.backgroundColor = "#c9a84c15";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#c9a84c44";
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                Adentrar
              </a>
            </div>
          </FadeInSection>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* ============================================ */}
      {/* SEÇÃO DO CASAL — Moldura com foto */}
      {/* ============================================ */}
      <section
        id="casal"
        className="relative py-24 md:py-32"
        style={{
          backgroundImage: `url(${IMAGES.parchment})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(26,15,5,0.75)" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <FadeInSection>
            <h2
              className="text-center text-3xl md:text-4xl mb-4"
              style={{ fontFamily: "'Cinzel Decorative', serif", color: "#c9a84c" }}
            >
              Os Noivos
            </h2>
            <p
              className="text-center mb-12 text-lg"
              style={{ fontFamily: "'Caudex', serif", color: "#a89070" }}
            >
              Unidos por um juramento tão forte quanto os muros de um castelo
            </p>
          </FadeInSection>

          <FadeInSection delay={0.3}>
            <div className="relative max-w-md mx-auto">
              {/* Ornate frame image */}
              <div className="relative">
                <img
                  src={IMAGES.frame}
                  alt="Moldura ornamental de roseira"
                  className="w-full h-auto relative z-10"
                />
                {/* Photo placeholder inside frame */}
                <div
                  className="absolute z-0 flex items-center justify-center"
                  style={{
                    top: "12%",
                    left: "14%",
                    right: "14%",
                    bottom: "10%",
                    backgroundColor: "#1a0f05",
                  }}
                >
                  <div className="text-center px-4">
                    <p
                      className="text-sm md:text-base"
                      style={{ fontFamily: "'Caudex', serif", color: "#6b5a40" }}
                    >
                      Insira aqui a vossa imagem
                    </p>
                    <p
                      className="text-xs mt-2"
                      style={{ fontFamily: "'Caudex', serif", color: "#4a3d2a" }}
                    >
                      (Substitua o src desta imagem pelo caminho da vossa foto)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>

          <OrnamentDivider className="mt-12" />
        </div>
      </section>

      {/* ============================================ */}
      {/* HISTÓRIA DE AMOR */}
      {/* ============================================ */}
      <section
        id="historia"
        className="relative py-24 md:py-32"
        style={{
          background: "linear-gradient(to bottom, #1a0f05, #120a03, #1a0f05)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <FadeInSection>
            <h2
              className="text-center text-3xl md:text-4xl mb-4"
              style={{ fontFamily: "'Cinzel Decorative', serif", color: "#c9a84c" }}
            >
              Nossa Saga
            </h2>
            <p
              className="text-center mb-16 text-lg"
              style={{ fontFamily: "'Caudex', serif", color: "#a89070" }}
            >
              A crônica de dois corações que o destino entrelaçou
            </p>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div
              className="relative p-8 md:p-12"
              style={{
                border: "1px solid #c9a84c33",
                background: "rgba(26,15,5,0.6)",
              }}
            >
              {/* Corner ornaments */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: "#c9a84c" }} />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2" style={{ borderColor: "#c9a84c" }} />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2" style={{ borderColor: "#c9a84c" }} />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: "#c9a84c" }} />

              {/* Capitular */}
              <p
                className="text-lg md:text-xl leading-relaxed mb-6"
                style={{ fontFamily: "'Caudex', serif", color: "#d4c4a0" }}
              >
                <span
                  className="float-left text-5xl md:text-6xl mr-3 mt-1"
                  style={{ fontFamily: "'Cinzel Decorative', serif", color: "#900020", lineHeight: "0.8" }}
                >
                  C
                </span>
                omo nos antigos contos que os bardos entoavam ao redor das fogueiras,
                assim começou a nossa história. Dois caminhos que pareciam distantes
                foram, pela providência, conduzidos a se cruzar. Naquele momento,
                como uma rosa que desabrocha ao primeiro raio de sol da primavera,
                nasceu entre nós algo que palavras não alcançam descrever.
              </p>

              <p
                className="text-lg md:text-xl leading-relaxed mb-6"
                style={{ fontFamily: "'Caudex', serif", color: "#d4c4a0" }}
              >
                Os dias tornaram-se mais luminosos, as noites mais serenas, e cada
                instante partilhado forjou um elo mais resistente que o aço das
                espadas dos cavaleiros de outrora. Descobrimos que o verdadeiro
                tesouro não jaz em cofres de ouro, mas no calor de uma mão que
                segura a outra quando o inverno chega.
              </p>

              <p
                className="text-lg md:text-xl leading-relaxed"
                style={{ fontFamily: "'Caudex', serif", color: "#d4c4a0" }}
              >
                E agora, diante de todos que amamos, selamos este pacto eterno.
                Não como um contrato escrito em pergaminho, mas como um juramento
                gravado nos nossos corações — para que, tal qual a roseira que
                floresce a cada estação, o nosso amor renasça mais forte e mais
                belo a cada amanhecer.
              </p>
            </div>
          </FadeInSection>

          <OrnamentDivider className="mt-16" />
        </div>
      </section>

      {/* ============================================ */}
      {/* INSTRUÇÕES DE VESTIMENTA */}
      {/* ============================================ */}
      <section
        id="vestimenta"
        className="relative py-24 md:py-32"
        style={{
          backgroundImage: `url(${IMAGES.parchment})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(26,15,5,0.8)" }} />
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <FadeInSection>
            <h2
              className="text-center text-3xl md:text-4xl mb-4"
              style={{ fontFamily: "'Cinzel Decorative', serif", color: "#c9a84c" }}
            >
              Código de Vestimenta
            </h2>
            <p
              className="text-center mb-16 text-lg"
              style={{ fontFamily: "'Caudex', serif", color: "#a89070" }}
            >
              Orientações para que vossa presença honre a corte
            </p>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div
              className="relative p-8 md:p-12 mb-10"
              style={{
                border: "1px solid #c9a84c33",
                background: "rgba(26,15,5,0.5)",
              }}
            >
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: "#c9a84c" }} />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2" style={{ borderColor: "#c9a84c" }} />

              <p
                className="text-lg md:text-xl leading-relaxed mb-8"
                style={{ fontFamily: "'Caudex', serif", color: "#d4c4a0" }}
              >
                <span
                  className="float-left text-5xl md:text-6xl mr-3 mt-1"
                  style={{ fontFamily: "'Cinzel Decorative', serif", color: "#900020", lineHeight: "0.8" }}
                >
                  R
                </span>
                ogamos que, ao preparar vossas vestimentas para esta celebração,
                tenhais em mente o espírito de uma corte medieval. Não se trata
                de uma mascarada ou de um baile de fantasias, mas de uma homenagem
                elegante aos tempos de outrora.
              </p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-2 gap-8">
            <FadeInSection delay={0.3}>
              <div
                className="p-6 md:p-8 h-full"
                style={{
                  border: "1px solid #0a5c0a44",
                  background: "rgba(10,92,10,0.08)",
                }}
              >
                <h3
                  className="text-xl mb-6"
                  style={{ fontFamily: "'Cinzel', serif", color: "#c9a84c" }}
                >
                  Para as Damas
                </h3>
                <ul
                  className="space-y-4 text-base leading-relaxed"
                  style={{ fontFamily: "'Caudex', serif", color: "#d4c4a0", listStyle: "none" }}
                >
                  <li className="flex gap-3">
                    <span style={{ color: "#900020" }}>&#10045;</span>
                    <span>Vestidos longos em tons escuros: borgonha, verde-escuro, azul-noite, marrom ou preto</span>
                  </li>
                  <li className="flex gap-3">
                    <span style={{ color: "#900020" }}>&#10045;</span>
                    <span>Tecidos nobres como veludo, cetim ou renda são bem-vindos</span>
                  </li>
                  <li className="flex gap-3">
                    <span style={{ color: "#900020" }}>&#10045;</span>
                    <span>Mangas longas, decotes discretos e cintura marcada remetem ao período</span>
                  </li>
                  <li className="flex gap-3">
                    <span style={{ color: "#900020" }}>&#10045;</span>
                    <span>Acessórios em dourado ou prata complementam com elegância</span>
                  </li>
                  <li className="flex gap-3">
                    <span style={{ color: "#900020" }}>&#10045;</span>
                    <span>Evitai cores claras, estampas modernas e tecidos sintéticos brilhantes</span>
                  </li>
                </ul>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.5}>
              <div
                className="p-6 md:p-8 h-full"
                style={{
                  border: "1px solid #0a5c0a44",
                  background: "rgba(10,92,10,0.08)",
                }}
              >
                <h3
                  className="text-xl mb-6"
                  style={{ fontFamily: "'Cinzel', serif", color: "#c9a84c" }}
                >
                  Para os Cavaleiros
                </h3>
                <ul
                  className="space-y-4 text-base leading-relaxed"
                  style={{ fontFamily: "'Caudex', serif", color: "#d4c4a0", listStyle: "none" }}
                >
                  <li className="flex gap-3">
                    <span style={{ color: "#900020" }}>&#10045;</span>
                    <span>Trajes sociais em tons escuros: preto, marrom, borgonha ou verde-escuro</span>
                  </li>
                  <li className="flex gap-3">
                    <span style={{ color: "#900020" }}>&#10045;</span>
                    <span>Camisas de linho ou algodão com gola padre ou mandarim são ideais</span>
                  </li>
                  <li className="flex gap-3">
                    <span style={{ color: "#900020" }}>&#10045;</span>
                    <span>Coletes, capas curtas ou blazers com corte clássico são bem-vindos</span>
                  </li>
                  <li className="flex gap-3">
                    <span style={{ color: "#900020" }}>&#10045;</span>
                    <span>Botas ou sapatos de couro escuro completam a vestimenta</span>
                  </li>
                  <li className="flex gap-3">
                    <span style={{ color: "#900020" }}>&#10045;</span>
                    <span>Evitai roupas esportivas, jeans, tênis e camisetas estampadas</span>
                  </li>
                </ul>
              </div>
            </FadeInSection>
          </div>

          <FadeInSection delay={0.7}>
            <p
              className="text-center mt-12 text-base italic"
              style={{ fontFamily: "'Caudex', serif", color: "#a89070" }}
            >
              Lembrai-vos: buscamos a elegância de uma corte, não a extravagância
              de um espetáculo. Que vossas vestes reflitam nobreza e bom gosto,
              sem parecer uma fantasia ou indumentária de feira medieval.
            </p>
          </FadeInSection>

          <OrnamentDivider className="mt-16" />
        </div>
      </section>

      {/* ============================================ */}
      {/* TRANSIÇÃO — Rosas congelando */}
      {/* ============================================ */}
      <section
        id="transicao"
        className="relative py-0"
        style={{ minHeight: "60vh" }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${IMAGES.transition})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(26,15,5,0.6), rgba(10,22,40,0.7))",
          }}
        />
        <div className="relative z-10 flex items-center justify-center min-h-[60vh] px-6">
          <FadeInSection>
            <div className="text-center max-w-2xl">
              <p
                className="text-lg md:text-xl leading-relaxed"
                style={{ fontFamily: "'Caudex', serif", color: "#c8d8e8" }}
              >
                Assim como as estações mudam e o jardim de rosas adormece
                sob o manto branco do inverno, convidamos vossas mercês
                a nos acompanhar numa nova jornada...
              </p>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ============================================ */}
      {/* PRESENTE — Lua de mel no Chile */}
      {/* ============================================ */}
      <section
        id="presente"
        className="relative py-24 md:py-32"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(10,22,40,0.85), rgba(15,25,50,0.9)), url(${IMAGES.chile})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <FadeInSection>
            <h2
              className="text-center text-3xl md:text-4xl mb-4"
              style={{ fontFamily: "'Cinzel Decorative', serif", color: "#a8b4c0" }}
            >
              Um Presente de Amor
            </h2>
            <p
              className="text-center mb-16 text-lg"
              style={{ fontFamily: "'Caudex', serif", color: "#8a9aaa" }}
            >
              Se desejais nos agraciar com vossa generosidade
            </p>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div
              className="relative p-8 md:p-12"
              style={{
                border: "1px solid #a8b4c044",
                background: "rgba(15,25,50,0.5)",
              }}
            >
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: "#a8b4c0" }} />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2" style={{ borderColor: "#a8b4c0" }} />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2" style={{ borderColor: "#a8b4c0" }} />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: "#a8b4c0" }} />

              <p
                className="text-lg md:text-xl leading-relaxed mb-6"
                style={{ fontFamily: "'Caudex', serif", color: "#c8d8e8" }}
              >
                <span
                  className="float-left text-5xl md:text-6xl mr-3 mt-1"
                  style={{ fontFamily: "'Cinzel Decorative', serif", color: "#a8b4c0", lineHeight: "0.8" }}
                >
                  S
                </span>
                e em vosso coração habita o desejo de nos presentear, rogamos
                humildemente que considereis nos auxiliar a realizar um sonho que
                acalentamos há muito: contemplar a neve pela primeira vez.
              </p>

              <p
                className="text-lg md:text-xl leading-relaxed mb-6"
                style={{ fontFamily: "'Caudex', serif", color: "#c8d8e8" }}
              >
                Nossa lua de mel será nas terras geladas do Chile, onde as
                montanhas dos Andes se vestem de branco e o frio abraça os
                viajantes como um velho amigo. Sonhamos em caminhar juntos
                por entre os flocos de neve, sentindo pela primeira vez aquele
                toque gelado que tantas vezes imaginamos.
              </p>

              <p
                className="text-lg md:text-xl leading-relaxed"
                style={{ fontFamily: "'Caudex', serif", color: "#c8d8e8" }}
              >
                Vossa contribuição, por menor que seja, será como um floco de
                neve que, junto a tantos outros, forma o manto branco dos nossos
                sonhos. Ficamos eternamente gratos por cada gesto de carinho.
              </p>
            </div>
          </FadeInSection>

          <OrnamentDivider variant="silver" className="mt-16" />
        </div>
      </section>

      {/* ============================================ */}
      {/* CHAVE PIX */}
      {/* ============================================ */}
      <section
        id="pix"
        className="relative py-24 md:py-32"
        style={{
          background: "linear-gradient(to bottom, rgba(15,25,50,0.95), #0a1628)",
        }}
      >
        <div className="max-w-2xl mx-auto px-6 relative z-10 text-center">
          <FadeInSection>
            <h2
              className="text-3xl md:text-4xl mb-4"
              style={{ fontFamily: "'Cinzel Decorative', serif", color: "#a8b4c0" }}
            >
              Chave Pix
            </h2>
            <p
              className="mb-12 text-lg"
              style={{ fontFamily: "'Caudex', serif", color: "#8a9aaa" }}
            >
              Para aqueles que desejam contribuir com nossa jornada
            </p>
          </FadeInSection>

          <FadeInSection delay={0.3}>
            <div
              className="p-8 md:p-10 inline-block"
              style={{
                border: "1px solid #a8b4c044",
                background: "rgba(15,25,50,0.6)",
                minWidth: "280px",
              }}
            >
              <p
                className="text-sm uppercase tracking-[0.2em] mb-4"
                style={{ fontFamily: "'Cinzel', serif", color: "#8a9aaa" }}
              >
                Chave Pix
              </p>
              <p
                className="text-xl md:text-2xl font-bold mb-6 select-all"
                style={{ fontFamily: "'Caudex', serif", color: "#c8d8e8", wordBreak: "break-all" }}
              >
                sua-chave-pix-aqui
              </p>
              <button
                onClick={() => {
                  navigator.clipboard.writeText("sua-chave-pix-aqui");
                  const btn = document.getElementById("copy-btn");
                  if (btn) {
                    btn.textContent = "Copiado!";
                    setTimeout(() => { btn.textContent = "Copiar Chave"; }, 2000);
                  }
                }}
                id="copy-btn"
                className="px-6 py-2 text-sm uppercase tracking-[0.15em] transition-all duration-300"
                style={{
                  fontFamily: "'Cinzel', serif",
                  color: "#a8b4c0",
                  border: "1px solid #a8b4c044",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#a8b4c0";
                  e.currentTarget.style.backgroundColor = "#a8b4c015";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#a8b4c044";
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                Copiar Chave
              </button>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.5}>
            <p
              className="mt-12 text-base italic"
              style={{ fontFamily: "'Caudex', serif", color: "#6b7a8a" }}
            >
              "Que cada gesto de bondade vos seja retribuído em dobro,
              pois a generosidade é a mais nobre das virtudes."
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* ============================================ */}
      {/* FOOTER */}
      {/* ============================================ */}
      <footer
        className="relative py-12"
        style={{ background: "#0a1628" }}
      >
        <div className="text-center px-6">
          <OrnamentDivider variant="silver" />
          <p
            className="text-sm mt-4"
            style={{ fontFamily: "'Cinzel', serif", color: "#4a5a6a", letterSpacing: "0.1em" }}
          >
            Com amor e gratidão
          </p>
        </div>
      </footer>
    </div>
  );
}