'use client';

import React, { useState } from 'react';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  IdCard,
  Mail,
  GraduationCap,
  Building,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { loginUser, registerUser } from '../../lib/api';

interface AuthCardProps {
  onSuccessLogin?: (userData: any) => void;
}

export function AuthCard({ onSuccessLogin }: AuthCardProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  // Form de Login
  const [identificador, setIdentificador] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [lembrarUsuario, setLembrarUsuario] = useState(true);

  // Form de Registro / Primeiro Acesso
  const [regMatricula, setRegMatricula] = useState('');
  const [regNome, setRegNome] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regCpf, setRegCpf] = useState('');
  const [regCampus, setRegCampus] = useState('João Pessoa');
  const [regSenha, setRegSenha] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);

  // Estados de Operação
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loggedUser, setLoggedUser] = useState<any | null>(null);

  // Preenchimento com Credenciais de Teste
  const fillDemoCredentials = () => {
    setActiveTab('login');
    setIdentificador('20241014040001');
    setSenha('senha123');
    setErrorMessage(null);
    setSuccessMessage('Credenciais do aluno Lucas Ramos preenchidas!');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  // Medidor de Força da Senha
  const calculatePasswordStrength = (pass: string) => {
    if (!pass) return 0;
    let score = 0;
    if (pass.length >= 6) score += 25;
    if (pass.length >= 8) score += 25;
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score += 25;
    if (/[0-9]/.test(pass) || /[^A-Za-z0-9]/.test(pass)) score += 25;
    return score;
  };

  const passwordStrength = calculatePasswordStrength(regSenha);

  // Handler de Login
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsLoading(true);

    try {
      const response = await loginUser({ identificador, senha });
      setSuccessMessage(`Bem-vindo(a), ${response.usuario.nome}!`);
      setLoggedUser(response.usuario);

      if (onSuccessLogin) {
        onSuccessLogin(response.usuario);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Falha ao autenticar.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handler de Registro / Primeiro Acesso
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsLoading(true);

    try {
      const response = await registerUser({
        matricula: regMatricula,
        nome: regNome,
        email: regEmail,
        cpf: regCpf,
        senha: regSenha,
        campus: regCampus,
      });

      setSuccessMessage(`Conta ativada com sucesso para ${response.usuario.nome}!`);
      setLoggedUser(response.usuario);

      if (onSuccessLogin) {
        onSuccessLogin(response.usuario);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Falha ao registrar.');
    } finally {
      setIsLoading(false);
    }
  };

  // Se já autenticado no protótipo, exibe card institucional limpo
  if (loggedUser) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md mx-auto p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-md text-center"
      >
        <div className="w-14 h-14 mx-auto mb-3.5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#006633]">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#006633] border border-emerald-200 mb-2">
          Autenticado no SUAP
        </span>
        <h3 className="text-xl font-bold text-slate-900 mb-1">
          {loggedUser.nome}
        </h3>
        <p className="text-xs text-slate-500 mb-6 font-mono">
          Matrícula: {loggedUser.matricula} • {loggedUser.campus}
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-left">
          <div>
            <span className="text-[11px] text-slate-500 font-semibold uppercase">Período</span>
            <p className="text-sm font-bold text-slate-900">2026.1 ({loggedUser.periodoAtual}º)</p>
          </div>
          <div>
            <span className="text-[11px] text-slate-500 font-semibold uppercase">CRA</span>
            <p className="text-sm font-bold text-[#006633]">{loggedUser.cra?.toFixed(1) || '87.5'}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              alert('Avançando para o Dashboard Acadêmico!');
            }}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-xl font-semibold text-sm bg-[#006633] hover:bg-[#004d26] text-white shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Acessar Painel do Aluno</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setLoggedUser(null);
              setSuccessMessage(null);
            }}
            className="w-full min-h-[44px] py-2 px-4 rounded-xl font-medium text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Sair ou Trocar Conta
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Card Principal Institucional Clean */}
      <div className="relative rounded-2xl bg-white border border-slate-200/90 shadow-md p-6 sm:p-8">
        {/* Abas Alternáveis Sóbrias */}
        <div className="relative flex rounded-xl bg-slate-100 p-1 mb-6 border border-slate-200">
          <button
            type="button"
            onClick={() => {
              setActiveTab('login');
              setErrorMessage(null);
            }}
            className={`relative flex-1 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer z-10 ${
              activeTab === 'login' ? 'text-slate-900 font-bold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {activeTab === 'login' && (
              <motion.div
                layoutId="activeTabPill"
                className="absolute inset-0 bg-white rounded-lg shadow-sm border border-slate-200/80"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10">Acessar Conta</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('register');
              setErrorMessage(null);
            }}
            className={`relative flex-1 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer z-10 ${
              activeTab === 'register' ? 'text-slate-900 font-bold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {activeTab === 'register' && (
              <motion.div
                layoutId="activeTabPill"
                className="absolute inset-0 bg-white rounded-lg shadow-sm border border-slate-200/80"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10">Primeiro Acesso</span>
          </button>
        </div>

        {/* Mensagens de Alerta */}
        <AnimatePresence mode="wait">
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-start gap-2.5 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs mb-4"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{errorMessage}</span>
            </motion.div>
          )}

          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs mb-4"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>{successMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form: LOGIN */}
        {activeTab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="identificador"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Usuário (Matrícula ou E-mail)
              </label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="identificador"
                  type="text"
                  required
                  autoComplete="username"
                  value={identificador}
                  onChange={(e) => setIdentificador(e.target.value)}
                  placeholder="Ex: 20241014040001 ou siape"
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#006633] focus:border-[#006633] transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="senha"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Senha
                </label>
                <a
                  href="#recuperar-senha"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Utilize a aba "Primeiro Acesso" ou solicite redefinição junto à Coordenação/DAA do seu campus.');
                  }}
                  className="text-xs text-[#006633] hover:text-[#004d26] hover:underline font-medium cursor-pointer"
                >
                  Esqueceu a senha?
                </a>
              </div>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="senha"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Informe sua senha"
                  className="w-full min-h-[44px] pl-10 pr-11 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#006633] focus:border-[#006633] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={lembrarUsuario}
                  onChange={(e) => setLembrarUsuario(e.target.checked)}
                  className="rounded border-slate-300 text-[#006633] focus:ring-[#006633] w-4 h-4"
                />
                <span>Lembrar meu usuário</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[44px] mt-2 py-2.5 px-4 rounded-xl font-bold text-sm bg-[#006633] hover:bg-[#004d26] text-white shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Acessando...</span>
                </>
              ) : (
                <>
                  <span>Acessar o SUAP</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          /* Form: PRIMEIRO ACESSO / ATIVAÇÃO */
          <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="regMatricula"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Matrícula Institucional
              </label>
              <div className="relative">
                <IdCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="regMatricula"
                  type="text"
                  required
                  value={regMatricula}
                  onChange={(e) => setRegMatricula(e.target.value)}
                  placeholder="Ex: 20261014040001"
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#006633] transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="regNome"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Nome Completo
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="regNome"
                  type="text"
                  required
                  value={regNome}
                  onChange={(e) => setRegNome(e.target.value)}
                  placeholder="Nome oficial de matrícula"
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#006633] transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="regEmail"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  E-mail Institucional
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="regEmail"
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="aluno@academico.ifpb.edu.br"
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#006633] transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="regCpf"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  CPF
                </label>
                <input
                  id="regCpf"
                  type="text"
                  required
                  value={regCpf}
                  onChange={(e) => setRegCpf(e.target.value)}
                  placeholder="000.000.000-00"
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#006633] transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="regCampus"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Campus
              </label>
              <div className="relative">
                <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  id="regCampus"
                  value={regCampus}
                  onChange={(e) => setRegCampus(e.target.value)}
                  className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#006633] transition-all cursor-pointer"
                >
                  <option value="João Pessoa">Campus João Pessoa</option>
                  <option value="Campina Grande">Campus Campina Grande</option>
                  <option value="Cajazeiras">Campus Cajazeiras</option>
                  <option value="Patos">Campus Patos</option>
                  <option value="Sousa">Campus Sousa</option>
                  <option value="Monteiro">Campus Monteiro</option>
                  <option value="Guarabira">Campus Guarabira</option>
                  <option value="Picuí">Campus Picuí</option>
                  <option value="Cabedelo">Campus Cabedelo</option>
                  <option value="Santa Rita">Campus Santa Rita</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="regSenha"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Definir Nova Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="regSenha"
                  type={showRegPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={regSenha}
                  onChange={(e) => setRegSenha(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full min-h-[44px] pl-10 pr-11 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#006633] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowRegPassword(!showRegPassword)}
                  aria-label={showRegPassword ? 'Ocultar senha' : 'Exibir senha'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {regSenha.length > 0 && (
                <div className="mt-2 space-y-1">
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        passwordStrength <= 25
                          ? 'w-1/4 bg-rose-500'
                          : passwordStrength <= 50
                          ? 'w-2/4 bg-amber-500'
                          : passwordStrength <= 75
                          ? 'w-3/4 bg-emerald-500'
                          : 'w-full bg-[#006633]'
                      }`}
                    />
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Força da senha:{' '}
                    {passwordStrength <= 25
                      ? 'Fraca'
                      : passwordStrength <= 50
                      ? 'Média'
                      : 'Forte e segura'}
                  </span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full min-h-[44px] mt-2 py-2.5 px-4 rounded-xl font-bold text-sm bg-[#006633] hover:bg-[#004d26] text-white shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Ativando...</span>
                </>
              ) : (
                <>
                  <GraduationCap className="w-4 h-4" />
                  <span>Ativar Conta de Aluno</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Atalho Demo */}
        <div className="mt-6 pt-5 border-t border-slate-200">
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left transition-all flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-emerald-100 text-[#006633]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-900 group-hover:text-[#006633]">
                  Aluno de Teste (Lucas Ramos)
                </span>
                <p className="text-[11px] text-slate-500">
                  Matrícula 20241014040001
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#006633] group-hover:translate-x-0.5 transition-transform">
              Preencher →
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
