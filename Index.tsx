import { Star, Truck, CreditCard, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
const testimonials = [{
  name: "Carlos Alberto",
  age: 58,
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/dep-1.webp",
  text: "Eu levantava pelo menos 4 vezes por noite para ir ao banheiro. Depois de 3 semanas usando o VitaVin, minha vida mudou. Agora durmo a noite inteira e acordo descansado. Agradeço demais por esse produto!"
}, {
  name: "Marcos Antônio",
  age: 64,
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/dep-2.webp",
  text: "Meu médico disse que minha próstata estava inflamada. Comecei a usar o VitaVin como complemento natural e os exames melhoraram. Estou me sentindo mais forte e com muito mais disposição!"
}, {
  name: "João Ricardo",
  age: 73,
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/dep-3.webp",
  text: "Eu tinha vergonha de falar sobre isso, mas o incômodo era grande. Depois que comecei o VitaVin, percebi que o problema foi diminuindo a cada dia. Hoje voltei a me sentir confiante e com mais qualidade de vida."
}, {
  name: "Roberto Borges",
  age: 49,
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/dep-4.webp",
  text: "Com a idade, a gente acha normal perder o controle urinário, mas não é! O VitaVin me mostrou que dá pra envelhecer com saúde. Não sinto mais dor, nem aquela urgência constante. É um alívio enorme!"
}];
const benefits = [{
  title: "Reduz inflamações na próstata",
  description: "Os ativos naturais do VitaVin ajudam a combater inflamações que causam dor, inchaço e desconforto na região prostática, proporcionando alívio e mais qualidade de vida no dia a dia."
}, {
  title: "Melhora o fluxo urinário",
  description: "Sua fórmula exclusiva age diretamente nos tecidos prostáticos, ajudando a restaurar o fluxo urinário normal e reduzindo a sensação de esvaziamento incompleto da bexiga."
}, {
  title: "Reduz idas ao banheiro à noite",
  description: "Um dos maiores benefícios do VitaVin é a melhora significativa no sono, já que muitos usuários relatam menos interrupções noturnas para urinar."
}, {
  title: "Estimula a função hormonal",
  description: "Com ingredientes que favorecem o equilíbrio hormonal masculino, o VitaVin ajuda a manter os níveis de testosterona saudáveis, promovendo energia, disposição e bem-estar geral."
}, {
  title: "Aumenta a libido e desempenho",
  description: "Ao cuidar da próstata, o VitaVin contribui indiretamente para a melhora da performance masculina, resgatando a confiança e o prazer na vida íntima."
}, {
  title: "Melhora a qualidade de vida",
  description: "Com menos desconforto, mais controle e mais disposição, o VitaVin devolve ao homem a liberdade de viver plenamente, sem se preocupar constantemente com os sintomas prostáticos."
}];
const ingredients = [{
  name: "Cúrcuma",
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/ingre-1.webp",
  description: "É um dos anti-inflamatórios naturais mais potentes conhecidos. A curcumina combate inflamações e pode ajudar a reduzir o tamanho da próstata aumentada."
}, {
  name: "Extrato de Própolis",
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/ingre-2.webp",
  description: "Rico em compostos bioativos com ação antibacteriana e anti-inflamatória, o própolis ajuda a proteger a próstata contra infecções e inflamações crônicas."
}, {
  name: "Extrato Seco de Uva",
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/ingre-3.webp",
  description: "Poderosos antioxidantes que combatem os radicais livres, prevenindo o envelhecimento celular e reduzindo o risco de alterações celulares na próstata."
}, {
  name: "Vitamina B12",
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/ingre-4.webp",
  description: "Contribui para o metabolismo celular e o equilíbrio hormonal, ajudando a manter o bom funcionamento do sistema reprodutor masculino."
}, {
  name: "Vitamina D3",
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/ingre-5.webp",
  description: "Ajuda na modulação dos hormônios masculinos e na resposta imunológica, sendo essencial para prevenir inflamações crônicas."
}, {
  name: "Trans-Resveratrol",
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/ingre-6.webp",
  description: "Atua como um protetor celular natural. Estudos mostram que o resveratrol ajuda a impedir o crescimento anormal de células prostáticas."
}];
const faqs = [{
  question: "O que é o VitaVin?",
  answer: "VitaVin é um suplemento natural em gotas desenvolvido para cuidar da saúde masculina e proteger a próstata. Sua fórmula contém ativos antioxidantes e anti-inflamatórios que ajudam a prevenir inflamações e complicações prostáticas."
}, {
  question: "Como devo usar o VitaVin?",
  answer: "Basta ingerir 12 gotas por dia, diluídas em meio copo de água, 30 minutos antes de dormir. Esse horário potencializa a absorção e a ação dos ativos durante o descanso noturno."
}, {
  question: "Em quanto tempo começo a sentir os resultados?",
  answer: "Os primeiros resultados costumam aparecer entre 2 a 4 semanas de uso contínuo, dependendo do organismo. O ideal é usar o VitaVin diariamente para manter a saúde da próstata em equilíbrio."
}, {
  question: "O VitaVin tem contraindicações ou efeitos colaterais?",
  answer: "Por ser um produto 100% natural, o VitaVin não causa efeitos colaterais e não possui contraindicações. Mesmo assim, se você faz uso de medicamentos contínuos, é importante consultar seu médico antes de iniciar o uso."
}, {
  question: "O VitaVin serve apenas para quem já tem problema de próstata?",
  answer: "Não. O VitaVin também é indicado para prevenir inflamações e proteger a próstata de futuras complicações, especialmente para homens acima dos 40 anos."
}, {
  question: "Por quanto tempo devo usar o VitaVin?",
  answer: "O uso contínuo é recomendado. A próstata exige cuidado diário, e quanto mais tempo o VitaVin for utilizado, maiores e mais duradouros serão os benefícios."
}];
const pricingPlans = [{
  bottles: 1,
  duration: "1 mês",
  price: "183,99",
  installment: "19,78",
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/1vitavin_1.webp",
  highlight: false,
  link: "https://ev.braip.com/ref?pl=pla89d91&ck=chekrd6p&af=afi4v16d7d"
}, {
  bottles: 3,
  duration: "3 meses",
  price: "297,00",
  installment: "29,96",
  image: "https://vitavin.com.br/wp-content/uploads/2025/12/3vitavin_1.webp",
  highlight: true,
  badge: "MAIS VENDIDO",
  title: "Compre 2 Ganhe 1",
  link: "https://ev.braip.com/ref?pl=plae6g66&ck=chekrd6p&af=afi4v16d7d"
}, {
  bottles: 5,
  duration: "5 meses",
  price: "347,00",
  installment: "35,01",
  image: "/images/vitavin-6-potes.png",
  highlight: false,
  badge: "MELHOR CUSTO-BENEFÍCIO",
  title: "Compre 4 Ganhe 2",
  link: "https://ev.braip.com/ref?pl=plaq404l&ck=chekrd6p&af=afi4v16d7d"
}];
export default function Index() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const nextTestimonial = () => {
    setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
  };
  const prevTestimonial = () => {
    setCurrentTestimonial(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };
  return <main className="min-h-screen">
      {/* Top Banner */}
      <div className="bg-gradient-hero py-3 text-center overflow-hidden">
        <div className="relative">
          <div className="animate-marquee flex whitespace-nowrap">
            {[...Array(2)].map((_, i) => <div key={i} className="flex items-center gap-12 px-6">
                <span className="flex items-center gap-2 text-sm">
                  <Truck className="h-4 w-4" />
                  Frete grátis para todo o Brasil!
                </span>
                <span className="flex items-center gap-2 text-sm">
                  <CreditCard className="h-4 w-4" />
                  Até 12x no cartão!
                </span>
                <span className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="h-4 w-4" />
                  Site 100% seguro
                </span>
                <span className="flex items-center gap-2 text-sm">
                  <Truck className="h-4 w-4" />
                  Frete grátis para todo o Brasil!
                </span>
                <span className="flex items-center gap-2 text-sm">
                  <CreditCard className="h-4 w-4" />
                  Até 12x no cartão!
                </span>
                <span className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="h-4 w-4" />
                  Site 100% seguro
                </span>
              </div>)}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-20" aria-label="Hero">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(350_60%_25%_/_0.3)_0%,_transparent_70%)]" />
        <div className="container relative">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="animate-slide-up space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
                <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
                100% Natural e Seguro
              </div>
              
              <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                O segredo para uma{" "}
                <span className="text-gradient">próstata saudável</span>{" "}
                está em suas mãos
              </h1>
              
              <p className="mx-auto max-w-xl text-lg text-muted-foreground lg:mx-0">
                VitaVin devolve sua energia, protege sua próstata e resgata sua potência masculina naturalmente.{" "}
                <strong className="text-secondary">SEJA HOMEM!</strong>... NOVAMENTE
              </p>

              <div className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                <Button variant="cta" size="xl" asChild>
                  <a href="#cards">QUERO COMPRAR AGORA</a>
                </Button>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ShieldCheck className="h-5 w-5 text-secondary" />
                  Garantia de 90 dias
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="absolute h-80 w-80 rounded-full bg-gradient-hero opacity-30 blur-3xl animate-pulse-slow" />
              <img src="https://vitavin.com.br/wp-content/uploads/2025/12/img-header.webp" alt="VitaVin - Suplemento Natural para Próstata" className="relative z-10 mx-auto w-full max-w-sm animate-float drop-shadow-2xl lg:max-w-md" loading="eager" />
            </div>
          </div>
        </div>
      </section>

      {/* About Product Section */}
      <section className="bg-card py-16 md:py-24" aria-labelledby="about-title">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative flex justify-center">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-border bg-muted/30 p-8">
                <img src="https://vitavin.com.br/wp-content/uploads/2025/12/1vitavin_1.webp" alt="VitaVin Frasco" className="mx-auto w-full max-w-xs drop-shadow-xl animate-float" loading="lazy" />
              </div>
            </div>

            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
                Sobre o Produto
              </span>
              
              <h2 id="about-title" className="text-3xl font-bold md:text-4xl lg:text-5xl">
                Conheça o <span className="text-gradient">VitaVin</span>
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                O VitaVin é um suplemento natural em gotas desenvolvido especialmente para a saúde masculina. 
                Sua fórmula exclusiva combina ingredientes poderosos como <strong className="text-foreground">Cúrcuma, Própolis, 
                Resveratrol e Vitaminas essenciais</strong> para proteger e fortalecer sua próstata.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Diferente de outros produtos, o VitaVin age de forma natural no organismo, 
                combatendo inflamações, melhorando o fluxo urinário e devolvendo a vitalidade 
                que você merece — <strong className="text-secondary">sem efeitos colaterais</strong>.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="rounded-xl border border-border bg-muted/50 p-4 text-center">
                  <span className="block text-3xl font-bold text-primary">100%</span>
                  <span className="text-sm text-muted-foreground">Natural</span>
                </div>
                <div className="rounded-xl border border-border bg-muted/50 p-4 text-center">
                  <span className="block text-3xl font-bold text-primary">12</span>
                  <span className="text-sm text-muted-foreground">Gotas por dia</span>
                </div>
                <div className="rounded-xl border border-border bg-muted/50 p-4 text-center">
                  <span className="block text-3xl font-bold text-primary">90</span>
                  <span className="text-sm text-muted-foreground">Dias de garantia</span>
                </div>
                <div className="rounded-xl border border-border bg-muted/50 p-4 text-center">
                  <span className="block text-3xl font-bold text-primary">6</span>
                  <span className="text-sm text-muted-foreground">Ingredientes ativos</span>
                </div>
              </div>

              <Button variant="cta" size="lg" asChild className="mt-4">
                <a href="#cards">QUERO MEU VITAVIN</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16" aria-labelledby="testimonials-title">
        <div className="container">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
              Depoimentos
            </span>
            <h2 id="testimonials-title" className="text-3xl font-bold md:text-4xl">
              O que nossos clientes dizem
            </h2>
          </div>

          <div className="relative mx-auto max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-border bg-muted/30 p-6 md:p-10">
              <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
                <img src={testimonials[currentTestimonial].image} alt={testimonials[currentTestimonial].name} className="h-24 w-24 rounded-full border-4 border-primary object-cover" loading="lazy" />
                <div className="flex-1 text-center md:text-left">
                  <div className="mb-2 flex items-center justify-center gap-1 md:justify-start">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />)}
                  </div>
                  <p className="mb-4 text-lg italic text-muted-foreground">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <p className="font-heading font-semibold">
                    {testimonials[currentTestimonial].name}, {testimonials[currentTestimonial].age} anos
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button onClick={prevTestimonial} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted transition-colors hover:bg-primary hover:text-primary-foreground" aria-label="Depoimento anterior">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => <button key={i} onClick={() => setCurrentTestimonial(i)} className={`h-2 w-2 rounded-full transition-colors ${i === currentTestimonial ? "bg-primary" : "bg-muted-foreground/30"}`} aria-label={`Ir para depoimento ${i + 1}`} />)}
              </div>
              <button onClick={nextTestimonial} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted transition-colors hover:bg-primary hover:text-primary-foreground" aria-label="Próximo depoimento">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16" aria-labelledby="benefits-title">
        <div className="container">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
              Diferencial
            </span>
            <h2 id="benefits-title" className="text-3xl font-bold md:text-4xl">
              Benefícios comprovados do{" "}
              <span className="text-secondary">VitaVin</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => <article key={index} className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-glow">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-hero text-xl font-bold">
                  {index + 1}
                </div>
                <h3 className="mb-3 font-heading text-xl font-semibold">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </article>)}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="cards" className="bg-card py-16" aria-labelledby="pricing-title">
        <div className="container">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
              Oferta
            </span>
            <h2 id="pricing-title" className="mb-4 text-3xl font-bold md:text-4xl">
              Aproveite nossas promoções imperdíveis!
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              VITAVIN devolve sua energia, protege sua próstata e resgata sua potência masculina naturalmente.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {pricingPlans.map((plan, index) => <article key={index} className={`relative overflow-hidden rounded-3xl border-2 transition-all duration-300 ${plan.highlight ? "border-secondary bg-gradient-card shadow-glow scale-105" : "border-border bg-card hover:border-primary/50"}`}>
                {plan.badge && <div className={`absolute left-0 right-0 top-0 py-2 text-center text-sm font-bold uppercase ${plan.highlight ? "bg-gradient-cta" : "bg-gradient-best text-background"}`}>
                    {plan.badge}
                  </div>}
                
                <div className={`p-6 text-center ${plan.badge ? "pt-14" : ""}`}>
                  <h3 className="mb-1 font-heading text-xl font-bold uppercase">
                    {plan.title || `Compre ${plan.bottles} Frasco${plan.bottles > 1 ? "s" : ""}`}
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Tratamento para {plan.duration}
                  </p>

                  <img src={plan.image} alt={`${plan.bottles} frasco${plan.bottles > 1 ? "s" : ""} de VitaVin`} className="mx-auto mb-6 h-48 object-contain" loading="lazy" />

                  <p className="text-sm text-muted-foreground">Por apenas 12x de</p>
                  <p className="mb-1 text-4xl font-bold text-secondary">
                    R${plan.installment}
                  </p>
                  <p className="mb-6 text-sm text-muted-foreground">
                    ou R${plan.price} à vista
                  </p>

                  <div className="mb-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Truck className="h-4 w-4" />
                    FRETE GRÁTIS
                  </div>

                  <Button variant={plan.highlight ? "cta" : "hero"} size="lg" className="w-full" asChild>
                    <a href={plan.link}>
                      COMPRAR AGORA
                    </a>
                  </Button>
                </div>
              </article>)}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-center text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-secondary" />
              Compra 100% segura
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-secondary" />
              Entrega garantida
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-secondary" />
              Pagamento facilitado
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="py-16" aria-labelledby="ingredients-title">
        <div className="container">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
              Ingredientes
            </span>
            <h2 id="ingredients-title" className="mb-4 text-3xl font-bold md:text-4xl">
              Conheça os poderosos ingredientes da nossa fórmula exclusiva!
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Desconforto, urgência e fluxo fraco? Seu corpo pode estar pedindo VitaVin
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ingredients.map((ingredient, index) => <article key={index} className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50">
                <div className="mb-4 flex items-center gap-4">
                  <img src={ingredient.image} alt={ingredient.name} className="h-16 w-16 rounded-full border-2 border-primary object-cover" loading="lazy" />
                  <h3 className="font-heading text-lg font-semibold">{ingredient.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{ingredient.description}</p>
              </article>)}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="bg-card py-16" aria-labelledby="technology-title">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <img src="https://vitavin.com.br/wp-content/uploads/2025/12/tecnologia.webp" alt="Tecnologia de Absorção do VitaVin" className="mx-auto max-w-md rounded-2xl" loading="lazy" />
            </div>
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
                Absorção Avançada
              </span>
              <h2 id="technology-title" className="text-3xl font-bold md:text-4xl">
                Absorção potencializada para máximos resultados!
              </h2>
              <p className="text-muted-foreground">
                O VitaVin utiliza tecnologia de absorção avançada que permite que os ativos cheguem diretamente onde você precisa, com máxima eficiência e rapidez. Diferente de cápsulas comuns, as gotas sublinguais são absorvidas até 5x mais rápido pelo organismo.
              </p>
              <Button variant="cta" size="lg" asChild>
                <a href="#cards">QUERO EXPERIMENTAR AGORA</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16" aria-labelledby="faq-title">
        <div className="container">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
              Dúvidas
            </span>
            <h2 id="faq-title" className="text-3xl font-bold md:text-4xl">
              Perguntas frequentes
            </h2>
          </div>

          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, index) => <div key={index} className="overflow-hidden rounded-xl border border-border bg-card">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between p-5 text-left font-heading font-semibold transition-colors hover:bg-muted/50" aria-expanded={openFaq === index}>
                  {faq.question}
                  <ChevronRight className={`h-5 w-5 shrink-0 transition-transform ${openFaq === index ? "rotate-90" : ""}`} />
                </button>
                {openFaq === index && <div className="border-t border-border bg-muted/30 p-5">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>}
              </div>)}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <img src="https://vitavin.com.br/wp-content/uploads/2025/12/logo-2.webp" alt="VitaVin Logo" className="mb-4 h-16" loading="lazy" />
              <p className="text-muted-foreground">
                Encerre o terrível ciclo de noites mal dormidas.
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-heading font-semibold">Formas de pagamento</h3>
              <img src="https://evoluxnutrition.com.br/wp-content/uploads/2025/10/pgmto_att_1-1.webp" alt="Formas de pagamento aceitas" className="max-w-xs" loading="lazy" />
            </div>

            <div>
              <h3 className="mb-4 font-heading font-semibold">Links</h3>
              <nav className="space-y-2">
                <a href="#" className="block text-muted-foreground transition-colors hover:text-primary">
                  Termos de uso
                </a>
                <a href="#" className="block text-muted-foreground transition-colors hover:text-primary">
                  Política de privacidade
                </a>
                <a href="#" className="block text-muted-foreground transition-colors hover:text-primary">
                  Política de Reembolso
                </a>
              </nav>
            </div>
          </div>

          <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
            <p>Este site não é afiliado ao Facebook, Google ou qualquer entidade do Facebook Inc. ou Alphabet Inc.</p>
            <p className="mt-2">© 2025 VitaVin - Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </main>;
}