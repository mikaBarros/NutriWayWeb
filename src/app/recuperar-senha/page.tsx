
'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { requestPasswordRecovery } from '../../services/auth-security';

const RecuperarSenha = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setMessage('');
    setError('');
    setLoading(true);

    try {
      await requestPasswordRecovery(email.trim());

      setMessage(
        'Se o e-mail informado estiver cadastrado, você receberá as instruções para redefinir sua senha.'
      );
    } catch {
      setMessage(
        'Se o e-mail informado estiver cadastrado, você receberá as instruções para redefinir sua senha.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-intro">
        <div className="rings"></div>
        <div>
          <h1>RECUPERE<br />SUA SENHA</h1>
          <p>Vamos ajudar você a recuperar seu acesso.</p>
        </div>
      </section>

      <section className="login-form-wrap">
        <form className="login-form" onSubmit={submit}>
          <h2>Recuperação de senha</h2>

          <p>
            Informe seu e-mail para receber as instruções
            de recuperação.
          </p>

          <label>
            <input
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={event => setEmail(event.target.value)}
              placeholder="Seu e-mail"
              autoComplete="email"
            />
          </label>

          {message && (
            <p style={{ color: '#075c2e', fontWeight: 600 }}>
              {message}
            </p>
          )}

          {error && (
            <p style={{ color: '#a3352b', fontWeight: 600 }}>
              {error}
            </p>
          )}

          <button
            className="primary big"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Enviando...' : 'Enviar instruções'}
          </button>

          <div className="line"></div>

          <p style={{ textAlign: 'center', marginTop: 18 }}>
            <Link href="/" style={{ color: '#075c2e', fontWeight: 700 }}>
              Voltar para o login
            </Link>
          </p>
        </form>
      </section>
    </div>
  );
};

export default RecuperarSenha;
