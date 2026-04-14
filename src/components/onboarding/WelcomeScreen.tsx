interface WelcomeScreenProps {
  onStart: () => void
  onLogin: () => void
}

export function WelcomeScreen({ onStart, onLogin }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 bg-bg">
      <div className="animate-fade-slide text-center">
        {/* Logo placeholder — will be replaced by Antigravity */}
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-accent to-accent2 flex items-center justify-center mx-auto mb-6 shadow-lg">
          <span className="text-white text-3xl font-black">ב</span>
        </div>

        <h1 className="text-4xl font-black text-text mb-4">ברור.</h1>

        <p className="text-lg text-text2 leading-relaxed mb-2">
          לראות את הכסף בבהירות.
        </p>
        <p className="text-lg text-text2 leading-relaxed mb-12">
          ביחד.
        </p>
      </div>

      <div className="w-full max-w-xs animate-fade-slide stagger-2">
        <button
          onClick={onStart}
          className="w-full py-4 bg-gradient-to-r from-accent to-accent2 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl active:scale-[0.98] transition-all"
        >
          בואו נתחיל ←
        </button>

        <button
          onClick={onLogin}
          className="w-full mt-4 py-3 text-accent font-medium text-sm hover:underline"
        >
          כבר יש חשבון? התחברות
        </button>
      </div>
    </div>
  )
}
