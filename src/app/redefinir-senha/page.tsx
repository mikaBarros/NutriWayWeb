
'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { updatePassword } from '../../services/auth-security';
import { getPasswordError } from '../../lib/security/password';

const RedefinirSenha = () => {
  const router = useRouter();

  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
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

    if (password !== confirmation) {
      setError('As senhas não são iguais.');
      return;
    }

    setLoading(true);

    try {
      await updatePassword(password);

      setMessage('Senha atualizada com sucesso!');

      setTimeout(() => {
        router.replace('/');
      }, 2000);
    } catch {
      setError(
        'Não foi possível atualizar a senha. Solicite um novo link de recuperação.'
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
          <h1>NOVA<br />SENHA</h1>
          <p>Defina uma nova senha para sua conta.</p>
        </div>
      </section>

      <section className="login-form-wrap">
        <form className="login-form" onSubmit={submit}>
          <h2>Redefinir senha</h2>

          <label>
            <input
              type="password"
              required
              minLength={12}
              value={password}
              onChange={event => setPassword(event.target.value)}
              placeholder="Nova senha"
              autoComplete="new-password"
            />
          </label>

          <label>
            <input
              type="password"
              required
              minLength={12}
              value={confirmation}
              onChange={event => setConfirmation(event.target.value)}
              placeholder="Confirme a nova senha"
              autoComplete="new-password"
            />
          </label>

          <p style={{ fontSize: 13, color: '#555' }}>
            A senha deve conter pelo menos 12 caracteres,
            incluindo letras, números e símbolos.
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
            {loading ? 'Atualizando...' : 'Atualizar senha'}
          </button>

          <p style={{ textAlign: 'center', marginTop: 18 }}>
            <Link href="/" style={{ color: '#075c2e', fontWeight: 700 }}>
              Voltar ao login
            </Link>
          </p>
        </form>
      </section>
    </div>
  );
};

export default RedefinirSenha;
