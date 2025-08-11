import './App.css'
import { useState } from 'react'
import { Menu, X, Phone, Instagram, ArrowRight, Target, Users, TrendingUp, Search, PenTool, BarChart3, ShoppingCart, Megaphone, GraduationCap } from 'lucide-react'
import heroImage from './assets/hero-image.jpg'
import logoEsparta from './assets/logo-esparta.jpg'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <img src={logoEsparta} alt="Esparta Mídia" className="h-10 w-auto" />
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-yellow-600 transition-colors">Home</button>
              <button onClick={() => scrollToSection('servicos')} className="text-gray-700 hover:text-yellow-600 transition-colors">Serviços</button>
              <button onClick={() => scrollToSection('metodologia')} className="text-gray-700 hover:text-yellow-600 transition-colors">Metodologia</button>
              <button onClick={() => scrollToSection('contato')} className="text-gray-700 hover:text-yellow-600 transition-colors">Contato</button>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <a href="tel:+5522999148883" className="bg-yellow-500 text-black px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors font-semibold">
                Solicitar Orçamento
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-gray-700">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
                <button onClick={() => scrollToSection('home')} className="block px-3 py-2 text-gray-700 hover:text-yellow-600">Home</button>
                <button onClick={() => scrollToSection('servicos')} className="block px-3 py-2 text-gray-700 hover:text-yellow-600">Serviços</button>
                <button onClick={() => scrollToSection('metodologia')} className="block px-3 py-2 text-gray-700 hover:text-yellow-600">Metodologia</button>
                <button onClick={() => scrollToSection('contato')} className="block px-3 py-2 text-gray-700 hover:text-yellow-600">Contato</button>
                <a href="tel:+5522999148883" className="block px-3 py-2 bg-yellow-500 text-black rounded-lg text-center font-semibold">
                  Solicitar Orçamento
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-20 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Transforme seu <span className="text-yellow-600">negócio local</span> em referência digital
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Ajudamos pequenas empresas a conquistar mais clientes através de estratégias de marketing digital eficazes e diretas
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('contato')}
                  className="bg-yellow-500 text-black px-8 py-4 rounded-lg hover:bg-yellow-600 transition-colors flex items-center justify-center font-semibold"
                >
                  Quero Crescer Agora <ArrowRight className="ml-2" size={20} />
                </button>
                <button 
                  onClick={() => scrollToSection('metodologia')}
                  className="border-2 border-yellow-500 text-yellow-600 px-8 py-4 rounded-lg hover:bg-yellow-500 hover:text-black transition-colors font-semibold"
                >
                  Conhecer Metodologia
                </button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Empresário profissional" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Números/Credibilidade */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2 text-yellow-500">50+</div>
              <div className="text-gray-300">Empresas Atendidas</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-yellow-500">300%</div>
              <div className="text-gray-300">Crescimento Médio</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-yellow-500">5+</div>
              <div className="text-gray-300">Anos de Experiência</div>
            </div>
          </div>
        </div>
      </section>

      {/* Metodologia */}
      <section id="metodologia" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossa Metodologia em 3 Etapas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Um processo estruturado e comprovado para levar seu negócio ao próximo nível
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Etapa 1 - Descoberta */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="text-yellow-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">1ª Descoberta</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Análise completa do seu negócio</li>
                <li>• Identificação de oportunidades</li>
                <li>• Definição de estratégias personalizadas</li>
                <li>• Mapeamento da concorrência</li>
              </ul>
            </div>

            {/* Etapa 2 - Relacionamento */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-yellow-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">2ª Relacionamento</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Criação de conteúdo relevante</li>
                <li>• Construção de autoridade</li>
                <li>• Nutrição de leads qualificados</li>
                <li>• Fortalecimento da marca</li>
              </ul>
            </div>

            {/* Etapa 3 - Escala */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="text-yellow-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">3ª Escala</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• Otimização de campanhas</li>
                <li>• Aumento de investimento</li>
                <li>• Crescimento sustentável</li>
                <li>• Resultados exponenciais</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Serviços
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluções completas de marketing digital para pequenas empresas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* SEO */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Search className="text-yellow-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">SEO</h3>
              <p className="text-gray-600">Apareça no Google quando seus clientes procurarem pelos seus serviços</p>
            </div>

            {/* Criação de Conteúdo */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <PenTool className="text-yellow-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Criação de Conteúdo</h3>
              <p className="text-gray-600">Conteúdo que converte visitantes em clientes fiéis</p>
            </div>

            {/* Planejamento Estratégico */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="text-yellow-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Planejamento Estratégico</h3>
              <p className="text-gray-600">Estratégias sob medida para seu negócio crescer</p>
            </div>

            {/* Jornada de Compra */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <ShoppingCart className="text-yellow-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Jornada de Compra</h3>
              <p className="text-gray-600">Guie seus clientes até a compra de forma natural</p>
            </div>

            {/* Anúncios Pagos */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Megaphone className="text-yellow-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Anúncios Pagos</h3>
              <p className="text-gray-600">Resultados rápidos com investimento inteligente</p>
            </div>

            {/* Treinamento Comercial */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="text-yellow-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Treinamento Comercial</h3>
              <p className="text-gray-600">Capacite sua equipe para vender mais e melhor</p>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Por que escolher a Esparta Mídia?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Somos especialistas em pequenas empresas locais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-bold mb-2">Foco Local</h3>
              <p className="text-gray-300">Especialistas em negócios locais</p>
            </div>

            <div className="text-center">
              <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-bold mb-2">Atendimento Personalizado</h3>
              <p className="text-gray-300">Cada cliente é único para nós</p>
            </div>

            <div className="text-center">
              <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-bold mb-2">Metodologia Comprovada</h3>
              <p className="text-gray-300">Processo testado e aprovado</p>
            </div>

            <div className="text-center">
              <div className="bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-bold mb-2">Resultados Mensuráveis</h3>
              <p className="text-gray-300">Transparência total nos resultados</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pronto para transformar seu negócio?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Entre em contato conosco e descubra como podemos ajudar sua empresa a crescer
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Fale Conosco</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                    <Phone className="text-yellow-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Telefone</p>
                    <a href="tel:+5522999148883" className="text-yellow-600 hover:text-yellow-700">(22) 99914-8883</a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                    <Instagram className="text-yellow-600" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Instagram</p>
                    <a href="https://www.instagram.com/jorgesfilho/" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:text-yellow-700">@jorgesfilho</a>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a 
                  href="https://wa.me/5522999148883?text=Olá! Gostaria de saber mais sobre os serviços da Esparta Mídia." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center"
                >
                  Conversar no WhatsApp <ArrowRight className="ml-2" size={20} />
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Solicite um Orçamento</h3>
              <form className="space-y-4">
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                  <input type="text" id="nome" name="nome" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                  <input type="email" id="email" name="email" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500" />
                </div>
                <div>
                  <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                  <input type="tel" id="telefone" name="telefone" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500" />
                </div>
                <div>
                  <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-1">Nome da Empresa</label>
                  <input type="text" id="empresa" name="empresa" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500" />
                </div>
                <div>
                  <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
                  <textarea id="mensagem" name="mensagem" rows="4" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"></textarea>
                </div>
                <button type="submit" className="w-full bg-yellow-500 text-black py-3 rounded-lg hover:bg-yellow-600 transition-colors font-semibold">
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-yellow-500 mb-4">Esparta Mídia</h3>
              <p className="text-gray-300">
                Transformando pequenas empresas em referências digitais através de estratégias eficazes de marketing.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Serviços</h4>
              <ul className="space-y-2 text-gray-300">
                <li>SEO</li>
                <li>Criação de Conteúdo</li>
                <li>Planejamento Estratégico</li>
                <li>Anúncios Pagos</li>
                <li>Treinamento Comercial</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-gray-300">
                <p>(22) 99914-8883</p>
                <p>@jorgesfilho</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Esparta Mídia. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

