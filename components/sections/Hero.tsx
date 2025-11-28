import React from 'react';
import { ArrowRight, Bot, Zap, TrendingUp } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-hidden bg-slate-900 pt-20 pb-16 lg:pt-32 lg:pb-24">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
         <div className="absolute top-20 right-0 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl"></div>
         <div className="absolute bottom-0 left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-950/50 border border-brand-500/30 text-brand-400 text-sm font-medium mb-8 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          Vagas abertas para consultoria estratégica
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-4xl">
          Deixe de Ser Escravo do Operacional e <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-200">Automatize Seu Negócio</span>
        </h1>

        {/* Subhead */}
        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
          Criamos ecossistemas de automação com IA, Chatbots e n8n para que você pare de perder tempo com tarefas repetitivas e foque apenas no que coloca dinheiro no bolso.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button onClick={scrollToContact} size="lg" className="group">
            Quero Automatizar Minha Empresa
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="ghost" size="lg" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({behavior: 'smooth'})}>
            Entenda como funciona
          </Button>
        </div>

        {/* Trust Indicators / Mini Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-slate-400 text-sm font-medium border-t border-slate-800 pt-8 w-full max-w-4xl">
          <div className="flex items-center justify-center gap-2">
            <Bot className="h-5 w-5 text-brand-500" />
            <span>Chatbots Humanizados</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Zap className="h-5 w-5 text-brand-500" />
            <span>Automação de Processos</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <TrendingUp className="h-5 w-5 text-brand-500" />
            <span>Escalabilidade Real</span>
          </div>
        </div>
      </div>
    </div>
  );
};