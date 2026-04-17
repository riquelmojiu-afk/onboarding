import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, TrendingUp, BarChart3, Users } from "lucide-react";
import { useState, useEffect } from "react";

/**
 * SIMPLE Onboarding Page - Neomorphic Minimalist Design
 * Design Philosophy: Professional, clean, focused on authority and trust
 * - Large typography with generous whitespace
 * - Subtle neomorphic shadows for depth
 * - Purple (#7c3aed) primary with strategic accents
 * - Smooth animations on scroll
 */

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-bold text-lg text-gray-900">SIMPLE</span>
          </div>
          <Button className="bg-purple-600 hover:bg-purple-700 text-white">
            Agendar Reunião
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <img
            src="https://d36hbw14aib5lz.cloudfront.net/310519663557331787/QMEvFtkvGSQ4J6S8or7D9n/hero-background-2zZsCUYYVSwwkHEBMntyRE.webp?Expires=1807957420&Signature=n-nVenY~wNlf9B7No2jA8QT1bte1Q0cbsfm4sfygqJ6-p8-Rb-9S9JCfJd0tLRgMuNGbbx~V9nYCHQl4hfb2rFLoRW0v0jUuVBnMmvwbp7TOoxRry8bMU~n44-lTAiW~bfWLfGd6d0mLcaq7GlX0kA7J3KV6THHyDfJ0U2ZhAWP33V0niSpIxNOKh5M2THW-v-HWgkLL0q9IJfhg23S0Yrkvlv3PJ87C7Jdx3KyMBv~0Emvjno~MGrEyBPFwnRu3suvgbdfq7S2xa7ZB-adWdwL~YQspCcUbWq4QzuIc35Ip2rpdmBWWiM3NGNA~lfXrNXbb2aceNgJKTtDxyUSJqQ__&Key-Pair-Id=K1MP89RTKNH4J"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/40"></div>
        </div>

        <div className="container">
          <div className={`max-w-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="inline-block mb-6 px-4 py-2 bg-purple-100 rounded-full">
              <span className="text-purple-700 font-semibold text-sm">Bem-vinda à SIMPLE</span>
            </div>

            <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Sua autoridade no Instagram começa aqui
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              A SIMPLE é uma agência de marketing especializada em transformar profissionais de saúde em autoridades digitais. Vamos ajudá-la a construir presença, credibilidade e conexão com seu público.
            </p>

            <div className="flex gap-4">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white gap-2">
                Começar Agora <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-gray-300">
                Saiba Mais
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Como Trabalhamos</h2>
            <p className="text-lg text-gray-600">Metodologia comprovada para crescimento de autoridade</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Estratégia Personalizada</h3>
              <p className="text-gray-600 leading-relaxed">
                Desenvolvemos uma estratégia única baseada no seu perfil, especialidade e objetivos. Não usamos templates genéricos.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Conteúdo Estratégico</h3>
              <p className="text-gray-600 leading-relaxed">
                Criamos conteúdo que educa, inspira e posiciona você como autoridade. Cada post tem objetivo e propósito.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Crescimento Mensurável</h3>
              <p className="text-gray-600 leading-relaxed">
                Acompanhamos métricas reais: crescimento de seguidores, engajamento, alcance e conversão. Transparência total.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-gray-900 mb-16">Nosso Processo</h2>

          <div className="space-y-12">
            {/* Step 1 */}
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-purple-600 text-white font-bold text-lg">
                  1
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Diagnóstico e Análise</h3>
                <p className="text-gray-600 leading-relaxed">
                  Analisamos seu perfil atual, público, concorrentes e oportunidades. Entendemos seus objetivos e desafios específicos.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-purple-600 text-white font-bold text-lg">
                  2
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Planejamento Estratégico</h3>
                <p className="text-gray-600 leading-relaxed">
                  Criamos um plano detalhado com calendário editorial, temas, formatos e estratégias de engajamento personalizadas para você.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-purple-600 text-white font-bold text-lg">
                  3
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Produção e Execução</h3>
                <p className="text-gray-600 leading-relaxed">
                  Produzimos conteúdo de alta qualidade, gerenciamos publicações e interagimos com seu público para construir comunidade.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-purple-600 text-white font-bold text-lg">
                  4
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Análise e Otimização</h3>
                <p className="text-gray-600 leading-relaxed">
                  Monitoramos resultados, analisamos dados e otimizamos continuamente a estratégia para máximo impacto e ROI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-24 bg-gradient-to-br from-purple-50 to-white">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Resultados que Entregamos</h2>
            <p className="text-lg text-gray-600">Métricas reais de clientes que cresceram com a SIMPLE</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Result Card 1 */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <div className="flex items-start gap-4 mb-6">
                <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">+150% Crescimento</h3>
                  <p className="text-gray-600">Aumento médio de seguidores nos primeiros 6 meses</p>
                </div>
              </div>
            </div>

            {/* Result Card 2 */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <div className="flex items-start gap-4 mb-6">
                <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">+300% Engajamento</h3>
                  <p className="text-gray-600">Aumento em curtidas, comentários e compartilhamentos</p>
                </div>
              </div>
            </div>

            {/* Result Card 3 */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <div className="flex items-start gap-4 mb-6">
                <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">+500% Alcance</h3>
                  <p className="text-gray-600">Maior visibilidade e descoberta de novos públicos</p>
                </div>
              </div>
            </div>

            {/* Result Card 4 */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <div className="flex items-start gap-4 mb-6">
                <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Posicionamento</h3>
                  <p className="text-gray-600">Estabelecimento como autoridade na especialidade</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why SIMPLE Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Por que Escolher a SIMPLE?</h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <Users className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Especialistas em Saúde</h3>
                    <p className="text-gray-600">Entendemos os desafios únicos de profissionais de saúde</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <TrendingUp className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Foco em Resultados</h3>
                    <p className="text-gray-600">Cada ação é planejada para gerar crescimento real</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <BarChart3 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Transparência Total</h3>
                    <p className="text-gray-600">Relatórios mensais detalhados com todas as métricas</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-100 to-pink-50 rounded-2xl p-12 flex items-center justify-center">
              <img
                src="https://d36hbw14aib5lz.cloudfront.net/310519663557331787/QMEvFtkvGSQ4J6S8or7D9n/instagram-growth-illustration-32LwUoeGPb7BC9pmQ8LzyX.webp?Expires=1807957422&Signature=KaI5bob8liLqRvWmNQgmtTla0-rnjIWgSz3IX8g7uj2HKKgyuOcD0s0aLvfFo3J6nbGECIxO~pav4vIXfSdsl6osqlAQd2RKhGCA~TEylA6h5MnRXN073PfuSho7EYV~SdWl9~es-6Gxa7xd49i3iNV4s1~C0lhaLeIH7CtF51rY0CdK0dlU1Zlc21Z48eTxCKKMwCl4W1AaK2HEuBU6vXE0ODOxdZkaTLvvx72y95mPgbCSI~OJbofpEAKpcYa7RATAa2DwxWo86Y98TDDjlrDyGI3tfonOBtrLMNmIFtK2myDOfnkGZLwW~lj5fWlqH4iT9PvcMuAtb-xVjLvBag__&Key-Pair-Id=K1MP89RTKNH4J"
                alt="Growth Illustration"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-purple-600 to-purple-700">
        <div className="container text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Pronta para Crescer?</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Vamos transformar sua presença no Instagram em uma ferramenta poderosa de autoridade e conexão com seu público.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 gap-2">
              Agendar Reunião <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Falar com Especialista
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="font-bold text-white">SIMPLE</span>
              </div>
              <p className="text-sm">Agência de marketing especializada em autoridade digital para profissionais de saúde.</p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Serviços</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Gestão de Instagram</a></li>
                <li><a href="#" className="hover:text-white transition">Conteúdo Estratégico</a></li>
                <li><a href="#" className="hover:text-white transition">Consultoria Digital</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Sobre</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Contato</h4>
              <ul className="space-y-2 text-sm">
                <li>📧 contato@simple.com.br</li>
                <li>📱 (11) 9999-9999</li>
                <li>📍 São Paulo, SP</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 SIMPLE Agência de Marketing. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
