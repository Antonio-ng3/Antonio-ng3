import React, { useState } from 'react';
import { Star, ChevronDown, ChevronUp } from 'lucide-react';
import { Section } from '../ui/Section';

const testimonials = [
  {
    name: "Ricardo Silva",
    role: "CEO, Imobiliária Prime",
    text: "Antes da AutoFlow, perdíamos cerca de 40% dos leads por demora na resposta. Com o chatbot de IA, o agendamento de visitas dobrou no primeiro mês.",
    initials: "RS"
  },
  {
    name: "Mariana Costa",
    role: "Diretora de Marketing, E-com Beauty",
    text: "A integração automática entre o Shopify e nosso CRM salvou minha equipe de horas preenchendo planilhas. Agora focamos só em estratégia.",
    initials: "MC"
  },
  {
    name: "Felipe Andrade",
    role: "Fundador, TechSolutions",
    text: "O investimento se pagou em 2 semanas. A automação de follow-up recuperou vendas que a gente nem sabia que estava perdendo.",
    initials: "FA"
  }
];

const faqs = [
  {
    q: "Preciso saber programar para usar o sistema?",
    a: "Absolutamente não. Nós entregamos a solução 'chave na mão'. Você e sua equipe só precisam usar as ferramentas que já usam (WhatsApp, CRM), nós cuidamos de toda a mágica nos bastidores."
  },
  {
    q: "A automação funciona para o meu nicho?",
    a: "Se você recebe leads, atende clientes ou preenche dados repetitivamente, sim. Trabalhamos com imobiliárias, e-commerces, clínicas, infoprodutores e prestadores de serviço."
  },
  {
    q: "E se a ferramenta parar de funcionar?",
    a: "Nosso contrato inclui suporte e monitoramento. Se uma integração cair (o que é raro), nós recebemos um alerta e atuamos para corrigir antes mesmo de você perceber."
  },
  {
    q: "Quanto tempo demora a implementação?",
    a: "Projetos simples levam de 3 a 5 dias úteis. Projetos complexos de ecossistema completo levam de 15 a 20 dias. Nosso foco é agilidade."
  }
];

export const SocialFAQ: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      {/* Social Proof */}
      <Section id="testimonials" background="darker">
        <h2 className="text-3xl font-bold text-center text-white mb-12">Quem já automatizou e aprovou</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-slate-900 p-8 rounded-2xl border border-slate-800 relative">
              <div className="absolute -top-4 left-8">
                 <div className="w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center font-bold text-white text-lg">
                   {t.initials}
                 </div>
              </div>
              <div className="flex gap-1 mb-4 mt-2">
                {[1,2,3,4,5].map(star => <Star key={star} className="h-4 w-4 text-yellow-500 fill-yellow-500" />)}
              </div>
              <p className="text-slate-300 mb-6 italic">"{t.text}"</p>
              <div>
                <p className="text-white font-bold">{t.name}</p>
                <p className="text-slate-500 text-sm">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" background="dark" className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-white mb-12">Perguntas Frequentes</h2>
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div key={idx} className="border border-slate-800 rounded-lg bg-slate-900 overflow-hidden">
              <button 
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none hover:bg-slate-800/50 transition-colors"
              >
                <span className="text-lg font-medium text-white">{item.q}</span>
                {openFaq === idx ? <ChevronUp className="text-brand-500" /> : <ChevronDown className="text-slate-500" />}
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-slate-400 leading-relaxed border-t border-slate-800/50 mt-2">
                  {item.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
};