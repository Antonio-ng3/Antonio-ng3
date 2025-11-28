import React from 'react';
import { AlertTriangle, CheckCircle2, XCircle, Workflow, Database, MessageSquare } from 'lucide-react';
import { Section } from '../ui/Section';

export const ProblemSolution: React.FC = () => {
  return (
    <>
      {/* Problem Section */}
      <Section id="problem" background="darker">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Seu negócio está <span className="text-red-500">travado</span> no manual?
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Identifique se sua operação sofre de algum destes sintomas críticos que impedem o crescimento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: AlertTriangle,
              title: "Perda de Leads",
              desc: "O cliente chama no WhatsApp e demora horas para ser atendido. Resultado: ele compra do concorrente."
            },
            {
              icon: XCircle,
              title: "Caos nas Planilhas",
              desc: "Dados descentralizados, copy-paste infinito e erros humanos que custam caro no final do mês."
            },
            {
              icon: Workflow,
              title: "Dependência de Pessoas",
              desc: "Sua operação para quando um funcionário adoece ou sai de férias. Você não tem um sistema, tem um emprego."
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 hover:border-red-500/30 transition-colors group">
              <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                <item.icon className="h-6 w-6 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Solution Section */}
      <Section id="solution" background="dark">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-brand-900/30 text-brand-400 text-sm font-semibold mb-6">
              A Solução Definitiva
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Construímos a <span className="text-brand-500">Máquina de Vendas</span> que funciona enquanto você dorme
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Não entregamos apenas "robôs". Entregamos inteligência operacional. Conectamos suas ferramentas, qualificamos seus leads e organizamos sua casa usando o poder da IA.
            </p>

            <ul className="space-y-6">
              {[
                {
                  title: "Atendimento Híbrido e Inteligente",
                  desc: "IA que entende contexto e qualifica leads antes de passar para o humano.",
                  icon: MessageSquare
                },
                {
                  title: "Integrações Invisíveis (n8n)",
                  desc: "Conectamos seu CRM, WhatsApp, Gateway de Pagamento e Planilhas em tempo real.",
                  icon: Workflow
                },
                {
                  title: "Enriquecimento de Dados",
                  desc: "Nunca mais preencha um cadastro manualmente. O sistema faz por você.",
                  icon: Database
                }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-900/50 flex items-center justify-center mt-1">
                    <item.icon className="h-5 w-5 text-brand-500" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                    <p className="text-slate-400 text-sm mt-1">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
             {/* Abstract Code/Automation Visual */}
             <div className="absolute inset-0 bg-brand-500 blur-[100px] opacity-20"></div>
             <div className="relative bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-2 text-xs text-slate-500 font-mono">workflow_automation.json</span>
                </div>
                <div className="space-y-4 font-mono text-xs md:text-sm">
                  <div className="flex items-center gap-3 text-slate-300">
                    <span className="text-purple-400">trigger:</span> 
                    <span className="bg-slate-900 px-2 py-1 rounded border border-slate-800">Novo Lead (WhatsApp)</span>
                  </div>
                  <div className="w-0.5 h-4 bg-slate-700 ml-4"></div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <span className="text-blue-400">action:</span> 
                    <span className="bg-slate-900 px-2 py-1 rounded border border-slate-800">IA Qualifica Lead</span>
                  </div>
                   <div className="w-0.5 h-4 bg-slate-700 ml-4"></div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <span className="text-yellow-400">condition:</span> 
                    <span className="bg-slate-900 px-2 py-1 rounded border border-slate-800">Interessado? == Sim</span>
                  </div>
                  <div className="w-0.5 h-4 bg-slate-700 ml-4"></div>
                   <div className="flex items-center gap-3 text-slate-300">
                    <span className="text-brand-400">success:</span> 
                    <span className="bg-brand-900/30 text-brand-400 px-2 py-1 rounded border border-brand-500/30">Agendar Reunião + Atualizar CRM</span>
                  </div>
                </div>

                {/* Floating Card */}
                <div className="absolute -bottom-6 -right-6 bg-slate-900 p-4 rounded-xl border border-slate-700 shadow-xl flex items-center gap-3 animate-bounce duration-[3000ms]">
                   <div className="bg-green-500/20 p-2 rounded-full">
                      <CheckCircle2 className="h-6 w-6 text-green-500" />
                   </div>
                   <div>
                      <p className="text-xs text-slate-400">Resultado</p>
                      <p className="text-sm font-bold text-white">+32% Conversão</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </Section>
    </>
  );
};