
'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signUp } from '../../services/auth-security';
import { getPasswordError } from '../../lib/security/password';

const Cadastro = () => {
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError('');
    setMessage('');

    const passwordError = getPasswordError(password);

    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (!fullName.trim() || !email.trim()) {
      setError('Preencha todos os campos.');
      return;
    }

    setLoading(true);

    try {
      const result = await signUp({
        fullName: fullName.trim(),
        email: email.trim(),
        password
      });

      if (result.hasSession) {
        router.replace('/dashboard');
        router.refresh();
      } else {
        setMessage(
          'Conta criada! Verifique seu e-mail para confirmar o cadastro.'
        );
      }
    } catch {
      setError('Não foi possível realizar o cadastro. Verifique os dados e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-intro">
        <div className="rings"></div>
        <div>
          <h1>CRIE SUA<br />CONTA</h1>
          <p>Comece a acompanhar seus pacientes.</p>
        </div>
      </section>

      <section className="login-form-wrap">
        <form className="login-form" onSubmit={submit}>
          <h2>Cadastro</h2>

          <label>
            <input
              type="text"
              required
              value={fullName}
              onChange={event => setFullName(event.target.value)}
              placeholder="Nome completo"
              autoComplete="name"
              maxLength={120}
            />
          </label>

          <label>
            <input
              type="email"
              required
              value={email}
              onChange={event => setEmail(event.target.value)}
              placeholder="E-mail"
              autoComplete="email"
              maxLength={254}
            />
          </label>

          <label>
            <input
              type="password"
              required
              minLength={12}
              value={password}
              onChange={event => setPassword(event.target.value)}
              placeholder="Senha (mín. 12 caracteres)"
              autoComplete="new-password"
            />
          </label>

          <p style={{ fontSize: 13, color: '#555' }}>
            A senha deve conter:
            <br />
            • No mínimo 12 caracteres
            <br />
            • Letras
            <br />
            • Números
            <br />
            • Símbolos
          </p>

          {error && (
            <p style={{ color: '#a3352b', fontWeight: 600 }}>
              {error}
            </p>
          )}

          {message && (
            <p style={{ color: '#075c2e', fontWeight: 600 }}>
              {message}
            </p>
          )}

          <button
            className="primary big"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Criando...' : 'Criar conta'}
          </button>

          <div className="line"></div>

          <p style={{ textAlign: 'center', marginTop: 18 }}>
            Já tem conta?{' '}
            <Link
              href="/"
              style={{ color: '#075c2e', fontWeight: 700 }}
            >
              Entrar
            </Link>
          </p>
        </form>
      </section>
    </div>
  );
};

export default Cadastro;
