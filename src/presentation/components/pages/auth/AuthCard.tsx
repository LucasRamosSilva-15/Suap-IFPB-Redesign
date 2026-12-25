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

interface AuthUser {
  id?: string;
  matricula: string;
  nome: string;
  email?: string;
  campus: string;
  periodoAtual?: number;
  cra?: number;
  situacao?: string;
}

interface AuthCardProps {
  onSuccessLogin?: (userData: AuthUser) => void;
}

export function AuthCard({ onSuccessLogin }: AuthCardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  const [identificador, setIdentificador] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [lembrarUsuario, setLembrarUsuario] = useState(true);

  const [regMatricula, setRegMatricula] = useState('');
  const [regNome, setRegNome] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regCpf, setRegCpf] = useState('');
  const [regCampus, setRegCampus] = useState('João Pessoa');
  const [regSenha, setRegSenha] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loggedUser, setLoggedUser] = useState<AuthUser | null>(null);

  const fillDemoCredentials = () => {
    setActiveTab('login');
    setIdentificador('20241014040001');
    setSenha('senha123');
    setErrorMessage(null);
    setSuccessMessage('Credenciais do aluno Lucas Ramos preenchidas!');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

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
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Falha ao autenticar.';
      setErrorMessage(msg || 'Falha ao autenticar.');
    } finally {
      setIsLoading(false);
    }
  };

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
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Falha ao registrar.';
      setErrorMessage(msg || 'Falha ao registrar.');
    } finally {
      setIsLoading(false);
    }
  };

  if (loggedUser) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[430px] mx-auto p-6 sm:p-7 skeuo-card is-hero text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25, delay: 0.1 }}
          className="skeuo-icon-chip is-lg is-mint mx-auto mb-4"
        >
          <CheckCircle2 className="w-6 h-6 text-[var(--emerald-primary)]" />
        </motion.div>

        <span className="skeuo-badge-semantic mb-2">
          Autenticado no SUAP
        </span>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--ink-primary)] skeuo-letterpress-light mb-1">
          {loggedUser.nome}
        </h3>
        <p className="text-xs text-[var(--ink-muted)] mb-5 font-mono">
          Matrícula: {loggedUser.matricula} • {loggedUser.campus}
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6 p-4 skeuo-well text-left">
          <div>
            <span className="text-[10px] text-[var(--ink-secondary)] font-bold uppercase tracking-[0.06em] skeuo-letterpress-light">
              Período Letivo
            </span>
            <p className="text-sm font-bold text-[var(--ink-primary)] mt-0.5 tabular-nums">
              2026.1 ({loggedUser.periodoAtual}º)
            </p>
          </div>
          <div>
            <span className="text-[10px] text-[var(--ink-secondary)] font-bold uppercase tracking-[0.06em] skeuo-letterpress-light">
              CRA Geral
            </span>
            <p className="text-sm font-bold text-[var(--emerald-primary)] mt-0.5 tabular-nums">
              {loggedUser.cra?.toFixed(1) || '87.5'}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              alert('Avançando para o Dashboard Acadêmico com Bento Grid e Boletim!');
            }}
            className="skeuo-btn-emerald w-full h-[42px] font-bold"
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
            className="skeuo-btn-ghost w-full h-10 text-xs"
          >
            Sair ou Trocar Conta
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-[430px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative skeuo-card is-hero overflow-hidden p-5 sm:p-6"
      >
        <div role="tablist" className="skeuo-segmented-track w-full mb-5">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'login'}
            onClick={() => {
              setActiveTab('login');
              setErrorMessage(null);
            }}
            className={`skeuo-segmented-tab ${activeTab === 'login' ? 'is-active' : ''}`}
          >
            Acessar Conta
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'register'}
            onClick={() => {
              setActiveTab('register');
              setErrorMessage(null);
            }}
            className={`skeuo-segmented-tab ${activeTab === 'register' ? 'is-active' : ''}`}
          >
            Primeiro Acesso
          </button>
        </div>

        <AnimatePresence mode="wait">
          {errorMessage && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden mb-4"
            >
              <div className="skeuo-alert-banner is-error">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[var(--status-alert)]" />
                <span className="font-medium">{errorMessage}</span>
              </div>
            </motion.div>
          )}

          {successMessage && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden mb-4"
            >
              <div className="skeuo-alert-banner is-success">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[var(--emerald-primary)]" />
                <span className="font-medium">{successMessage}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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
                  className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mb-1.5"
                >
                  Usuário (Matrícula ou E-mail)
                </label>
                <div className="relative">
                  <input
                    id="identificador"
                    type="text"
                    required
                    autoComplete="username"
                    value={identificador}
                    onChange={(e) => setIdentificador(e.target.value)}
                    placeholder="Ex: 20241014040001 ou siape"
                    className="skeuo-input peer h-10 pl-9 pr-3"
                  />
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] transition-colors pointer-events-none" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="senha"
                    className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light"
                  >
                    Senha
                  </label>
                  <a
                    href="#recuperar-senha"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Utilize a aba "Primeiro Acesso" ou solicite redefinição junto à Coordenação/DAA do seu campus.');
                    }}
                    className="text-xs text-[var(--emerald-primary)] hover:underline font-semibold cursor-pointer transition-colors"
                  >
                    Esqueceu a senha?
                  </a>
                </div>
                <div className="relative">
                  <input
                    id="senha"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="Informe sua senha"
                    className="skeuo-input peer h-10 pl-9 pr-10"
                  />
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] transition-colors pointer-events-none" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                    className="skeuo-aux-btn absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2.5 cursor-pointer select-none text-xs text-[var(--ink-secondary)] font-medium">
                  <input
                    type="checkbox"
                    checked={lembrarUsuario}
                    onChange={(e) => setLembrarUsuario(e.target.checked)}
                    className="skeuo-checkbox"
                  />
                  <span>Lembrar meu usuário</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="skeuo-btn-emerald w-full h-[42px] mt-1 font-bold text-[13.5px]"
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
            </motion.form>
          ) : (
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
                  className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mb-1"
                >
                  Matrícula Institucional
                </label>
                <div className="relative">
                  <input
                    id="regMatricula"
                    type="text"
                    required
                    value={regMatricula}
                    onChange={(e) => setRegMatricula(e.target.value)}
                    placeholder="Ex: 20261014040001"
                    className="skeuo-input peer h-10 pl-9 pr-3 tabular-nums"
                  />
                  <IdCard className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] transition-colors pointer-events-none" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="regNome"
                  className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mb-1"
                >
                  Nome Completo
                </label>
                <div className="relative">
                  <input
                    id="regNome"
                    type="text"
                    required
                    value={regNome}
                    onChange={(e) => setRegNome(e.target.value)}
                    placeholder="Nome oficial de matrícula"
                    className="skeuo-input peer h-10 pl-9 pr-3"
                  />
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] transition-colors pointer-events-none" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="regEmail"
                    className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mb-1"
                  >
                    E-mail Institucional
                  </label>
                  <div className="relative">
                    <input
                      id="regEmail"
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="aluno@academico.ifpb.edu.br"
                      className="skeuo-input peer h-10 pl-9 pr-3 text-xs"
                    />
                    <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] transition-colors pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="regCpf"
                    className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mb-1"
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
                    className="skeuo-input h-10 px-3 text-xs tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="regCampus"
                  className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mb-1"
                >
                  Campus
                </label>
                <div className="relative">
                  <select
                    id="regCampus"
                    value={regCampus}
                    onChange={(e) => setRegCampus(e.target.value)}
                    className="skeuo-select peer h-10 pl-9 text-xs"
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
                  <Building className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] transition-colors pointer-events-none" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="regSenha"
                  className="block text-xs font-bold text-[var(--ink-primary)] skeuo-letterpress-light mb-1"
                >
                  Definir Nova Senha
                </label>
                <div className="relative">
                  <input
                    id="regSenha"
                    type={showRegPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={regSenha}
                    onChange={(e) => setRegSenha(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="skeuo-input peer h-10 pl-9 pr-10"
                  />
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] peer-focus:text-[var(--emerald-primary)] transition-colors pointer-events-none" />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword(!showRegPassword)}
                    aria-label={showRegPassword ? 'Ocultar senha' : 'Exibir senha'}
                    className="skeuo-aux-btn absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] p-1 cursor-pointer"
                  >
                    {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {regSenha.length > 0 && (
                  <div className="mt-2 space-y-1">
                    <div className="skeuo-progress-track">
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
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className={`h-full ${
                          passwordStrength <= 25
                            ? 'bg-[var(--status-alert)]'
                            : passwordStrength <= 50
                            ? 'bg-[var(--status-warning)]'
                            : 'bg-[var(--status-success)]'
                        }`}
                      />
                    </div>
                    <span className="text-[11px] text-[var(--ink-secondary)] font-medium">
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
                className="skeuo-btn-emerald w-full h-[42px] mt-1 font-bold text-[13.5px]"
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
            </motion.form>
          )}
        </AnimatePresence>

        <hr className="skeuo-divider-etched my-5" />

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="skeuo-helper-strip group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="skeuo-icon-chip">
                <Sparkles className="w-3.5 h-3.5 text-[var(--emerald-primary)]" />
              </div>
              <div className="min-w-0">
                <span className="block text-[11.5px] font-bold text-[var(--ink-primary)] leading-tight truncate">
                  Preencher dados de teste (Lucas Ramos)
                </span>
                <p className="text-[10.5px] text-[var(--ink-muted)] leading-tight mt-0.5 tabular-nums">
                  Matrícula 20241014040001 • senha123
                </p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[var(--emerald-primary)] whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
              Preencher →
            </span>
          </button>

          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="skeuo-helper-strip is-mint group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="skeuo-icon-chip is-emerald">
                <LayoutDashboard className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="block text-[11.5px] font-bold text-[var(--emerald-deep)] leading-tight truncate">
                  Acessar Painel do Aluno Diretamente
                </span>
                <p className="text-[10.5px] text-[var(--emerald-primary)] leading-tight mt-0.5">
                  Visualizar redesenho da tela pós-login
                </p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[var(--emerald-primary)] whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
              Entrar →
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
