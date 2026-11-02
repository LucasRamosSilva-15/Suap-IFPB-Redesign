'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  ChevronDown,
  HelpCircle,
  PlusCircle,
  ExternalLink,
  Search,
  CheckCircle2,
} from 'lucide-react';

export interface AreaServico {
  id: number;
  sigla: string;
  nome: string;
  descricao: string;
  faqs?: Array<{ pergunta: string; resposta: string }>;
}

interface ListarAreasServicoViewProps {
  modo: 'abrir-chamado' | 'perguntas-frequentes';
  onSelectAreaForTicket: (area: AreaServico) => void;
}

export function ListarAreasServicoView({
  modo,
  onSelectAreaForTicket,
}: ListarAreasServicoViewProps) {
  const [selectedAreaFaq, setSelectedAreaFaq] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const areas: AreaServico[] = [
    {
      id: 1,
      sigla: 'DAEST',
      nome: 'Assistência Estudantil - DAEST',
      descricao: 'Auxílio alimentação, transporte, moradia, apoio pedagógico e psicológico.',
      faqs: [
        {
          pergunta: 'Como solicitar o Auxílio Alimentação / Restaurante Universitário?',
          resposta:
            'A solicitação é realizada através do Edital da PRAE/DAEST aberto no início de cada semestre no SUAP. É necessário ter a Caracterização Socioeconômica preenchida e atualizada.',
        },
        {
          pergunta: 'Qual o prazo para justificativa de ausência no RU?',
          resposta:
            'O estudante tem até 48 horas úteis após a refeição não consumida para anexar a justificativa no módulo de Atividades Estudantis.',
        },
      ],
    },
    {
      id: 2,
      sigla: 'DGCOM',
      nome: 'Comunicação e Marketing - DGCOM',
      descricao: 'Divulgação de eventos acadêmicos, portal institucional, redes sociais e identidade visual.',
      faqs: [
        {
          pergunta: 'Como solicitar cobertura de eventos acadêmicos ou semanas tecnológicas?',
          resposta:
            'Abra um chamado com antecedência mínima de 5 dias úteis informando data, local, programação e público estimado do evento.',
        },
      ],
    },
    {
      id: 3,
      sigla: 'EAD',
      nome: 'Educação a Distância - EAD',
      descricao: 'Ambiente Virtual de Aprendizagem (Moodle), suporte a turmas remotas e capacitações.',
      faqs: [
        {
          pergunta: 'Minha disciplina não aparece no Moodle / AVA. O que fazer?',
          resposta:
            'A sincronização entre o SUAP e o Moodle ocorre a cada 2 horas. Caso sua matrícula tenha sido efetivada há mais de 24 horas e a disciplina não conste, abra um chamado para o suporte EAD.',
        },
      ],
    },
    {
      id: 4,
      sigla: 'DGEP',
      nome: 'Gestão de Pessoas - DGEP',
      descricao: 'Estágios obrigatórios/não-obrigatórios, convênios com empresas e dados funcionais.',
      faqs: [
        {
          pergunta: 'Como homologar o Termo de Compromisso de Estágio?',
          resposta:
            'O termo deve ser assinado digitalmente pelo estudante, concedente e orientador antes de ser anexado no processo eletrônico de estágio no SUAP.',
        },
      ],
    },
    {
      id: 5,
      sigla: 'DCML',
      nome: 'Manutenção Predial - DCML',
      descricao: 'Infraestrutura de salas de aula, laboratórios, climatização e reparos físicos no campus.',
      faqs: [
        {
          pergunta: 'Como relatar problemas com ar-condicionado ou iluminação em laboratório?',
          resposta:
            'Informe o bloco, número da sala e o patrimônio do equipamento danificado ao abrir o chamado.',
        },
      ],
    },
    {
      id: 6,
      sigla: 'DGTI',
      nome: 'Tecnologia da Informação - DGTI',
      descricao: 'E-mail acadêmico, conectividade Wi-Fi eduroam, acesso ao SUAP e laboratórios de informática.',
      faqs: [
        {
          pergunta: 'Como conectar à rede Wi-Fi eduroam no campus?',
          resposta:
            'Utilize seu e-mail institucional completo (ex: seu.nome@academico.ifpb.edu.br) e a mesma senha de acesso do SUAP.',
        },
        {
          pergunta: 'Esqueci minha senha do SUAP ou e-mail institucional. Como redefinir?',
          resposta:
            'Utilize o link "Esqueceu sua senha?" na tela inicial de login ou procure a Coordenação de TI do seu campus com documento com foto.',
        },
      ],
    },
  ];

  const filteredAreas = areas.filter(
    (a) =>
      a.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.descricao.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
      {/* Topo Oficial SUAP */}
      <div className="pb-4 border-b border-slate-200 space-y-1">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Listar Áreas do Serviço
        </h2>
        <p className="text-xs text-slate-500">
          - Selecione a Área do Serviço para a qual deseja{' '}
          <strong>
            {modo === 'abrir-chamado' ? 'abrir o chamado' : 'consultar Perguntas Frequentes'}
          </strong>
        </p>
      </div>

      {/* Busca */}
      <div className="relative max-w-md">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filtrar por nome do setor ou serviço..."
          className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#006633] focus:outline-hidden transition-colors"
        />
      </div>

      {/* Lista Numerada de Áreas de Serviço (conforme o SUAP oficial do print) */}
      <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 bg-white shadow-2xs">
        {filteredAreas.map((area) => {
          const isFaqOpen = selectedAreaFaq === area.id;

          return (
            <div key={area.id} className="transition-colors hover:bg-slate-50/60">
              <div
                onClick={() => {
                  if (modo === 'abrir-chamado') {
                    onSelectAreaForTicket(area);
                  } else {
                    setSelectedAreaFaq(isFaqOpen ? null : area.id);
                  }
                }}
                className="p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Número indicador estilizado */}
                  <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-[#006633] font-bold text-xs flex items-center justify-center shrink-0 transition-colors">
                    {area.id}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#006633] group-hover:underline truncate">
                      {area.nome}
                    </h3>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {area.descricao}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {modo === 'abrir-chamado' ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      className="px-3 py-1.5 rounded-lg bg-[#006633] hover:bg-emerald-800 text-white text-xs font-semibold shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Abrir Chamado</span>
                    </motion.button>
                  ) : (
                    <motion.div animate={{ rotate: isFaqOpen ? 180 : 0 }}>
                      <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#006633] transition-colors" />
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Accordion de Perguntas Frequentes quando no modo FAQ */}
              <AnimatePresence>
                {modo === 'perguntas-frequentes' && isFaqOpen && area.faqs && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden bg-slate-50/80 px-6 py-4 border-t border-slate-100 space-y-3"
                  >
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                      Dúvidas Comuns - {area.sigla}
                    </span>
                    {area.faqs.map((faq, idx) => (
                      <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200/80 space-y-1 text-xs">
                        <span className="font-bold text-slate-900 block flex items-center gap-1.5">
                          <HelpCircle className="w-3.5 h-3.5 text-[#006633]" />
                          {faq.pergunta}
                        </span>
                        <p className="text-slate-600 text-[11px] leading-relaxed pl-5">
                          {faq.resposta}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

