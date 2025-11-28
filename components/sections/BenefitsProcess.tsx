import React from 'react';
import { Clock, TrendingUp, ShieldCheck, Settings, Users, Smile } from 'lucide-react';
import { Section } from '../ui/Section';

export const BenefitsProcess: React.FC = () => {
  return (
    <>
      {/* Benefits Section */}
      <Section id="benefits" background="darker">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-6">Resultados Reais, Não Apenas "Hype"</h2>
          <p className="text-slate-400">
            O que acontece com sua empresa depois que implementamos nossa metodologia de automação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Clock, title: "Economia de Tempo", text: "Recupere 20h+ semanais da sua equipe eliminando tarefas manuais e repetitivas." },
            { icon: TrendingUp, title: "Aumento de Vendas", text: "Follow-up automático e instantâneo garante que nenhum lead esfrie na sua base." },
            { icon: ShieldCheck, title: "Zero Erro Humano", text: "Robôs não esquecem, não digitam errado e não ficam cansados. Dados 100% confiáveis." },
            { icon: Settings, title: "Processos Padronizados", text: "Sua empresa passa a rodar através de playbooks executados automaticamente pelo sistema." },
            { icon: Users, title: "Escala sem Contratar", text: "Dobre seu volume de atendimento sem precisar dobrar o tamanho da sua equipe de suporte." },
            { icon: Smile, title: "Melhor Experiência", text: "Seu cliente é atendido na hora, sente-se valorizado e compra mais rápido." }
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-brand-500/50 transition-all hover:shadow-lg hover:shadow-brand-900/10">
              <item.icon className="h-8 w-8 text-brand-500 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How it Works (Process) */}
      <Section id="how-it-works" background="dark">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Como Funciona Nosso Processo</h2>
          <p className="text-slate-400">Do caos à organização em 4 etapas simples.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 -translate-x-1/2"></div>

          <div className="space-y-12">
            {[
              { 
                step: "01", 
                title: "Diagnóstico e Alinhamento", 
                text: "Entendemos seus gargalos atuais, mapeamos seus processos e definimos onde a automação trará maior ROI imediato." 
              },
              { 
                step: "02", 
                title: "Arquitetura e Configuração", 
                text: "Desenhamos os fluxos, configuramos as ferramentas (n8n, CRM, AI) e preparamos o terreno. Tudo sem interromper sua operação atual." 
              },
              { 
                step: "03", 
                title: "Implementação e Testes", 
                text: "Colocamos a 'máquina' para rodar. Realizamos testes de estresse para garantir que tudo funcione perfeitamente sob pressão." 
              },
              { 
                step: "04", 
                title: "Suporte e Otimização", 
                text: "Não te abandonamos. Monitoramos os resultados, ajustamos a IA conforme necessário e garantimos que o sistema evolua com você." 
              }
            ].map((item, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row items-center gap-8 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Number Bubble */}
                <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-brand-600 border-4 border-slate-900 flex items-center justify-center font-bold text-white z-10 hidden md:flex">
                  {item.step}
                </div>
                
                {/* Mobile Number */}
                <div className="md:hidden w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center font-bold text-white mb-2">
                  {item.step}
                </div>

                <div className="flex-1 text-center md:text-right">
                   {/* Empty spacer for alignment logic */}
                </div>
                
                <div className={`flex-1 p-6 bg-slate-950 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors ${idx % 2 !== 0 ? 'md:text-right' : 'md:text-left'} text-center md:text-left w-full`}>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
};