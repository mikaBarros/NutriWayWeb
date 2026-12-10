
import { createClient } from '../lib/supabase/client';
import { getPasswordError } from '../lib/security/password';

export const signUp = async (input: {
  fullName: string;
  email: string;
  password: string;
}) => {
  const passwordError = getPasswordError(input.password);

  if (passwordError) {
    throw new Error(passwordError);
  }

  const { data, error } = await createClient().auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        full_name: input.fullName
      }
    }
  });

  if (error) {
    throw new Error('Não foi possível realizar o cadastro.');
  }

  return {
    hasSession: Boolean(data.session)
  };
};

export const requestPasswordRecovery = async (email: string) => {
  const { error } = await createClient().auth.resetPasswordForEmail(
    email,
    {
      redirectTo: `${window.location.origin}/redefinir-senha`
    }
  );

  if (error) {
    throw new Error('Não foi possível processar a solicitação.');
  }
};

export const updatePassword = async (password: string) => {
  const passwordError = getPasswordError(password);

  if (passwordError) {
    throw new Error(passwordError);
  }

  const { error } = await createClient().auth.updateUser({
    password
  });

  if (error) {
    throw new Error('Não foi possível atualizar a senha.');
  }
};
