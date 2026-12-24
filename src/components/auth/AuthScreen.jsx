import { useState } from 'react';
import {
  createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from '../../firebase/client';
import { Button } from '../ui/Button';

const MODES = {
  signIn: { title: 'Sign in', submit: 'Sign in' },
  signUp: { title: 'Create account', submit: 'Create account' },
  reset: { title: 'Reset password', submit: 'Send reset link' },
};

const ERRORS = {
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/user-not-found': 'Wrong email or password.',
  'auth/wrong-password': 'Wrong email or password.',
  'auth/invalid-email': "That email address doesn't look right.",
  'auth/email-already-in-use': 'There is already an account with that email. Sign in instead.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
  'auth/network-request-failed': "Can't reach the server. Check your connection and try again.",
  'auth/operation-not-allowed': "Email sign-in isn't turned on for this Firebase project.",
};

function errorMessage(error) {
  if (error.code === 'auth/weak-password' || error.code === 'auth/password-does-not-meet-requirements') {
    return 'Choose a stronger password, with at least 6 characters.';
  }
  return ERRORS[error.code] ?? 'Something went wrong. Please try again.';
}

const inputClass = 'w-full h-11 px-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/30 text-base focus:outline-none focus:border-teal/50 transition-colors';
const labelClass = 'block text-xs text-white/50 font-condensed uppercase tracking-wider mb-1.5';

export function AuthScreen() {
  const [mode, setMode] = useState('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const switchMode = (next) => {
    setMode(next);
    setPassword('');
    setError('');
    setNotice('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const address = email.trim();
      if (mode === 'signIn') await signInWithEmailAndPassword(auth, address, password);
      else if (mode === 'signUp') await createUserWithEmailAndPassword(auth, address, password);
      else {
        await sendPasswordResetEmail(auth, address);
        setNotice(`If there's an account for ${address}, a reset link is on its way. Check your spam folder too.`);
      }
    } catch (err) {
      console.error(err);
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-bg flex flex-col items-center justify-center px-5 py-10">
      <div className="w-full max-w-sm animate-fade-in">
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">⚽</div>
          <p className="font-condensed font-bold text-2xl text-white">Squad Manager</p>
          <p className="text-sm text-white/50 mt-1">Your squad, on every device.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
          <h1 className="font-condensed font-bold text-xl text-white mb-4">{MODES[mode].title}</h1>

          <label className={labelClass} htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className={`${inputClass} mb-4`}
          />

          {mode !== 'reset' && (
            <>
              <label className={labelClass} htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                required
                minLength={mode === 'signUp' ? 6 : undefined}
                autoComplete={mode === 'signUp' ? 'new-password' : 'current-password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className={`${inputClass} mb-4`}
              />
            </>
          )}

          {error && <p role="alert" className="text-sm text-danger mb-4">{error}</p>}
          {notice && <p role="status" className="text-sm text-teal mb-4">{notice}</p>}

          <Button type="submit" variant="primary" className="w-full" disabled={busy}>
            {busy ? 'Please wait…' : MODES[mode].submit}
          </Button>
        </form>

        <div className="flex justify-center gap-2 mt-4">
          {mode === 'signIn' ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => switchMode('signUp')}>Create account</Button>
              <Button variant="ghost" size="sm" onClick={() => switchMode('reset')}>Forgot password?</Button>
            </>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => switchMode('signIn')}>← Back to sign in</Button>
          )}
        </div>
      </div>
    </main>
  );
}
