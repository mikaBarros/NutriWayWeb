
const MIN_PASSWORD_LENGTH = 12;

export const validatePassword = (password: string): boolean => {
  const characters = Array.from(password);

  const hasMinimumLength = characters.length >= MIN_PASSWORD_LENGTH;
  const hasLetter = /\p{L}/u.test(password);
  const hasNumber = /\p{N}/u.test(password);
  const hasSymbol = /[^\p{L}\p{N}\s]/u.test(password);

  return hasMinimumLength && hasLetter && hasNumber && hasSymbol;
};

export const PASSWORD_REQUIREMENTS =
  'A senha deve possuir pelo menos 12 caracteres, incluindo letras, números e símbolos.';

export const getPasswordError = (password: string): string | null => {
  if (validatePassword(password)) return null;
  return PASSWORD_REQUIREMENTS;
};
