'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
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
  LayoutDashboard,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { loginUser, registerUser } from '@/presentation/lib/api';

interface AuthCardProps {
  onSuccessLogin?: (userData: any) => void;
}

export function AuthCard({ onSuccessLogin }: AuthCardProps) {
  const router = useRouter();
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
      setSuccessMessage(`Bem-vindo(a), ${response.usuario.nome}! Redirecionando...`);
      setLoggedUser(response.usuario);

      if (onSuccessLogin) {
        onSuccessLogin(response.usuario);
      }

      setTimeout(() => {
        router.push('/dashboard');
      }, 500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Falha ao autenticar.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handler de Registro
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

  // Se já autenticado no protótipo, exibe card institucional com animação rica
  if (loggedUser) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md mx-auto p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_50px_-12px_rgba(0,102,51,0.12),0_8px_24px_-4px_rgba(15,23,42,0.06)] text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25, delay: 0.1 }}
          className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-[#006633] shadow-inner"
        >
          <CheckCircle2 className="w-8 h-8" />
        </motion.div>

        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#006633] border border-emerald-200 mb-2">
          Autenticado no SUAP
        </span>
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-1">
          {loggedUser.nome}
        </h3>
        <p className="text-xs text-slate-500 mb-6 font-mono">
          Matrícula: {loggedUser.matricula} • {loggedUser.campus}
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6 p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-left shadow-xs">
          <div>
            <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Período Letivo</span>
            <p className="text-sm font-bold text-slate-900 mt-0.5">2026.1 ({loggedUser.periodoAtual}º)</p>
          </div>
          <div>
            <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">CRA Geral</span>
            <p className="text-sm font-bold text-[#006633] mt-0.5">{loggedUser.cra?.toFixed(1) || '87.5'}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <motion.button
            whileHover={{ scale: 1.015, y: -1 }}
            whileTap={{ scale: 0.985 }}
            type="button"
            onClick={() => {
              alert('Avançando para o Dashboard Acadêmico com Bento Grid e Boletim!');
            }}
            className="w-full min-h-[46px] py-3 px-5 rounded-xl font-bold text-sm bg-gradient-to-r from-[#006633] to-[#005229] hover:from-[#00592e] hover:to-[#004724] text-white shadow-[0_8px_20px_-4px_rgba(0,102,51,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Acessar Painel do Aluno</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="button"
            onClick={() => {
              setLoggedUser(null);
              setSuccessMessage(null);
            }}
            className="w-full min-h-[44px] py-2 px-4 rounded-xl font-semibold text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Sair ou Trocar Conta
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Card Principal com Animação de Entrada e Sombra Elevada */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-3xl bg-white border border-slate-200/90 shadow-[0_16px_40px_-8px_rgba(0,0,0,0.08),0_4px_16px_-2px_rgba(0,0,0,0.04)] p-6 sm:p-8"
      >
        {/* Abas Alternáveis com Mola Spring Fluida */}
        <div className="relative flex rounded-xl bg-slate-100/90 p-1 mb-6 border border-slate-200/80 shadow-inner">
          <button
            type="button"
            onClick={() => {
              setActiveTab('login');
              setErrorMessage(null);
            }}
            className={`relative flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer z-10 ${
              activeTab === 'login' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            {activeTab === 'login' && (
              <motion.div
                layoutId="activeTabPill"
                className="absolute inset-0 bg-white rounded-lg shadow-sm border border-slate-200/80"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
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
            className={`relative flex-1 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer z-10 ${
              activeTab === 'register' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            {activeTab === 'register' && (
              <motion.div
                layoutId="activeTabPill"
                className="absolute inset-0 bg-white rounded-lg shadow-sm border border-slate-200/80"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
              />
            )}
            <span className="relative z-10">Primeiro Acesso</span>
          </button>
        </div>

        {/* Mensagens de Alerta com Animação Fluida */}
        <AnimatePresence mode="wait">
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs mb-5 shadow-xs"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span className="font-medium">{errorMessage}</span>
            </motion.div>
          )}

          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs mb-5 shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#006633]" />
              <span className="font-medium">{successMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Conteúdo da Aba: LOGIN com Animação Deslizante */}
        <AnimatePresence mode="wait" initial={false}>
          {activeTab === 'login' ? (
            <motion.form
              key="login-form"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onSubmit={handleLoginSubmit}
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="identificador"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Usuário (Matrícula ou E-mail)
                </label>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#006633] transition-colors">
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
                    className="w-full min-h-[46px] pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50/70 hover:bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:ring-3 focus:ring-[#006633]/15 focus:border-[#006633] transition-all shadow-xs"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="senha"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Senha
                  </label>
                  <a
                    href="#recuperar-senha"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Utilize a aba "Primeiro Acesso" ou solicite redefinição junto à Coordenação/DAA do seu campus.');
                    }}
                    className="text-xs text-[#006633] hover:text-[#004d26] hover:underline font-semibold cursor-pointer transition-colors"
                  >
                    Esqueceu a senha?
                  </a>
                </div>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#006633] transition-colors">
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
                    className="w-full min-h-[46px] pl-10 pr-11 py-2.5 rounded-xl bg-slate-50/70 hover:bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:ring-3 focus:ring-[#006633]/15 focus:border-[#006633] transition-all shadow-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 font-medium">
                  <input
                    type="checkbox"
                    checked={lembrarUsuario}
                    onChange={(e) => setLembrarUsuario(e.target.checked)}
                    className="rounded border-slate-300 text-[#006633] focus:ring-[#006633] w-4 h-4 cursor-pointer"
                  />
                  <span>Lembrar meu usuário</span>
                </label>
              </div>

              {/* Botão de Ação com Microinteração Tátil */}
              <motion.button
                whileHover={{ scale: 1.015, y: -1 }}
                whileTap={{ scale: 0.985 }}
                type="submit"
                disabled={isLoading}
                className="w-full min-h-[46px] mt-2 py-3 px-4 rounded-xl font-bold text-sm bg-gradient-to-r from-[#006633] to-[#00542a] hover:from-[#005c2e] hover:to-[#004a25] text-white shadow-[0_8px_20px_-4px_rgba(0,102,51,0.35)] hover:shadow-[0_12px_24px_-4px_rgba(0,102,51,0.45)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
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
              </motion.button>
            </motion.form>
          ) : (
            /* Conteúdo da Aba: REGISTRO / PRIMEIRO ACESSO */
            <motion.form
              key="register-form"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onSubmit={handleRegisterSubmit}
              className="space-y-3.5"
            >
              <div>
                <label
                  htmlFor="regMatricula"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Matrícula Institucional
                </label>
                <div className="relative group">
                  <IdCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#006633] transition-colors" />
                  <input
                    id="regMatricula"
                    type="text"
                    required
                    value={regMatricula}
                    onChange={(e) => setRegMatricula(e.target.value)}
                    placeholder="Ex: 20261014040001"
                    className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl bg-slate-50/70 hover:bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:ring-3 focus:ring-[#006633]/15 focus:border-[#006633] transition-all shadow-xs"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="regNome"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Nome Completo
                </label>
                <div className="relative group">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#006633] transition-colors" />
                  <input
                    id="regNome"
                    type="text"
                    required
                    value={regNome}
                    onChange={(e) => setRegNome(e.target.value)}
                    placeholder="Nome oficial de matrícula"
                    className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl bg-slate-50/70 hover:bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:ring-3 focus:ring-[#006633]/15 focus:border-[#006633] transition-all shadow-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="regEmail"
                    className="block text-xs font-bold text-slate-700 mb-1"
                  >
                    E-mail Institucional
                  </label>
                  <div className="relative group">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#006633] transition-colors" />
                    <input
                      id="regEmail"
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="aluno@academico.ifpb.edu.br"
                      className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-xl bg-slate-50/70 hover:bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:bg-white focus:ring-3 focus:ring-[#006633]/15 focus:border-[#006633] transition-all shadow-xs"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="regCpf"
                    className="block text-xs font-bold text-slate-700 mb-1"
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
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-slate-50/70 hover:bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:bg-white focus:ring-3 focus:ring-[#006633]/15 focus:border-[#006633] transition-all shadow-xs"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="regCampus"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Campus
                </label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select
                    id="regCampus"
                    value={regCampus}
                    onChange={(e) => setRegCampus(e.target.value)}
                    className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:outline-none focus:bg-white focus:ring-3 focus:ring-[#006633]/15 focus:border-[#006633] transition-all cursor-pointer shadow-xs"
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
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Definir Nova Senha
                </label>
                <div className="relative group">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#006633] transition-colors" />
                  <input
                    id="regSenha"
                    type={showRegPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={regSenha}
                    onChange={(e) => setRegSenha(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full min-h-[44px] pl-10 pr-11 py-2 rounded-xl bg-slate-50/70 hover:bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:ring-3 focus:ring-[#006633]/15 focus:border-[#006633] transition-all shadow-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword(!showRegPassword)}
                    aria-label={showRegPassword ? 'Ocultar senha' : 'Exibir senha'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                  >
                    {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {regSenha.length > 0 && (
                  <div className="mt-2 space-y-1">
                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width:
                            passwordStrength <= 25
                              ? '25%'
                              : passwordStrength <= 50
                              ? '50%'
                              : passwordStrength <= 75
                              ? '75%'
                              : '100%',
                        }}
                        className={`h-full transition-all duration-300 ${
                          passwordStrength <= 25
                            ? 'bg-rose-500'
                            : passwordStrength <= 50
                            ? 'bg-amber-500'
                            : passwordStrength <= 75
                            ? 'bg-emerald-500'
                            : 'bg-[#006633]'
                        }`}
                      />
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium">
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

              <motion.button
                whileHover={{ scale: 1.015, y: -1 }}
                whileTap={{ scale: 0.985 }}
                type="submit"
                disabled={isLoading}
                className="w-full min-h-[46px] mt-2 py-3 px-4 rounded-xl font-bold text-sm bg-gradient-to-r from-[#006633] to-[#00542a] hover:from-[#005c2e] hover:to-[#004a25] text-white shadow-[0_8px_20px_-4px_rgba(0,102,51,0.35)] hover:shadow-[0_12px_24px_-4px_rgba(0,102,51,0.45)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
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
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Atalhos Demo com Elevação Suave e Hover Spring */}
        <div className="mt-6 pt-5 border-t border-slate-200 space-y-2">
          <motion.button
            whileHover={{ scale: 1.015, y: -1 }}
            whileTap={{ scale: 0.99 }}
            type="button"
            onClick={fillDemoCredentials}
            className="w-full py-2.5 px-3.5 rounded-2xl bg-slate-50/80 hover:bg-slate-100 border border-slate-200/90 text-left transition-all flex items-center justify-between group cursor-pointer shadow-xs hover:shadow-sm"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-100/70 text-[#006633] group-hover:scale-110 transition-transform duration-200">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 group-hover:text-[#006633] transition-colors">
                  Preencher dados de teste (Lucas Ramos)
                </span>
                <p className="text-[11px] text-slate-500">
                  Matrícula 20241014040001 • senha123
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#006633] group-hover:translate-x-1 transition-transform">
              Preencher →
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.015, y: -1 }}
            whileTap={{ scale: 0.99 }}
            type="button"
            onClick={() => router.push('/dashboard')}
            className="w-full py-2.5 px-3.5 rounded-2xl bg-emerald-50/70 hover:bg-emerald-100/70 border border-emerald-200 text-left transition-all flex items-center justify-between group cursor-pointer shadow-xs hover:shadow-sm"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#006633] text-white group-hover:scale-110 transition-transform duration-200">
                <LayoutDashboard className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#006633] transition-colors">
                  Acessar Painel do Aluno Diretamente
                </span>
                <p className="text-[11px] text-emerald-800">
                  Visualizar redesenho da tela pós-login
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#006633] group-hover:translate-x-1 transition-transform">
              Entrar →
            </span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
