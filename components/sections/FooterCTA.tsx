import React from 'react';
import { ArrowRight, Mail, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';

export const FooterCTA: React.FC = () => {
  return (
    <>
      {/* Final CTA */}
      <Section id="contact" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-600">
           {/* Abstract pattern */}
           <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-30"></div>
           <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-400 rounded-full blur-3xl opacity-20"></div>
           <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl opacity-20"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto para colocar sua empresa no piloto automático?
          </h2>
          <p className="text-brand-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Não deixe mais dinheiro na mesa por falta de processo. Agende uma consultoria gratuita de 30 minutos e descubra onde você está perdendo tempo.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-white text-brand-600 hover:bg-slate-100 shadow-xl">
              <MessageCircle className="mr-2 h-5 w-5" />
              Falar com Especialista no WhatsApp
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Solicitar Orçamento por E-mail
            </Button>
          </div>
          <p className="mt-6 text-sm text-brand-200 opacity-80">
            *Vagas limitadas para implementação este mês.
          </p>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold text-white tracking-tight">AutoFlow<span className="text-brand-500">.ai</span></span>
            <p className="mt-4 max-w-sm">
              Transformando caos em processos lucrativos através de Inteligência Artificial e Automação Avançada.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-brand-500 transition-colors"><Instagram className="h-6 w-6" /></a>
              <a href="#" className="hover:text-brand-500 transition-colors"><Linkedin className="h-6 w-6" /></a>
              <a href="#" className="hover:text-brand-500 transition-colors"><Mail className="h-6 w-6" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Chatbots com IA</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Automação de CRM</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integração de WhatsApp</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Consultoria n8n</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">Como funciona</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Cases de Sucesso</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-900 text-center text-sm">
          <p>© {new Date().getFullYear()} AutoFlow AI. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
};