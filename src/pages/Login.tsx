import { Eye, EyeOff } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { PageLoader } from '../components/PageLoader';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { loading, login, signup, user } = useAuth();
  const [registering, setRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const signupEnabled = import.meta.env.VITE_SIGNUP_ENABLED === 'true';

  if (loading) return <PageLoader />;
  if (user) return <Navigate replace to="/" />;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(undefined);
    setSubmitting(true);

    try {
      if (registering) await signup(username, password);
      else await login(username, password);
    } catch (requestError: unknown) {
      setError(requestError instanceof Error ? requestError.message : 'No pudimos completar esta acción. Inténtalo de nuevo.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-surface px-gutter py-8">
      <section className="w-full">
        <h1 className="font-serif text-xl font-medium text-ink">{registering ? 'Registrarse' : 'Iniciar sesión'}</h1>
        <p className="mt-2 text-ink-soft">{registering ? 'Crea tu acceso para entrar.' : 'Qué gusto verte de nuevo.'}</p>
        <form className="mt-6 grid gap-4" onSubmit={(event) => void submit(event)}>
          <Field autoComplete="username" label={registering ? 'Usuario' : 'Usuario o correo'} onChange={(event) => setUsername(event.target.value)} required value={username} />
          <div className="relative">
            <Field autoComplete={registering ? 'new-password' : 'current-password'} label="Clave" onChange={(event) => setPassword(event.target.value)} required type={showPassword ? 'text' : 'password'} value={password} />
            <Button aria-label={showPassword ? 'Ocultar clave' : 'Mostrar clave'} className="absolute bottom-0 right-0" variant="icon" onClick={() => setShowPassword((visible) => !visible)}>
              {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
            </Button>
          </div>
          {error && <p className="text-sm text-error" role="alert">{error}</p>}
          <Button loading={submitting} loadingLabel={registering ? 'Registrando…' : 'Iniciando…'} type="submit">
            {registering ? 'Registrarse' : 'Iniciar sesión'}
          </Button>
        </form>
        {signupEnabled && (
          <Button className="mt-4" variant="link" onClick={() => { setRegistering((current) => !current); setError(undefined); }}>
            {registering ? 'Ya tengo una cuenta' : 'Registrarse'}
          </Button>
        )}
      </section>
    </main>
  );
}
