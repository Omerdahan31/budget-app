import { useState } from 'react'
import { ShareNetworkIcon, LinkIcon, LockIcon } from '@phosphor-icons/react'

interface PartnerInviteProps {
  partnerName: string
  inviteUrl: string | null
  onCreateInvite: () => Promise<void>
  onSkip: () => void
}

export function PartnerInvite({ partnerName, inviteUrl, onCreateInvite, onSkip }: PartnerInviteProps) {
  const [copied, setCopied] = useState(false)
  const [creating, setCreating] = useState(false)

  async function handleShare() {
    if (!inviteUrl) {
      setCreating(true)
      await onCreateInvite()
      setCreating(false)
      return
    }

    // Try native share (WhatsApp, etc.)
    const shareText = `היי ${partnerName}! 👋\n\nהגדרתי חשבון ב-ברור כדי שננהל ביחד את הכסף שלנו — לראות לאן הולך הכסף, כמה נשאר, ולהפסיק לנחש.\n\nכל אחד עם כיס אישי פרטי 🔒\n\n${inviteUrl}`

    if (navigator.share) {
      try {
        await navigator.share({ text: shareText })
        return
      } catch {
        // User cancelled or share failed — fall through to copy
      }
    }

    // Fallback: copy to clipboard
    await navigator.clipboard.writeText(inviteUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  async function handleCopyLink() {
    if (!inviteUrl) {
      setCreating(true)
      await onCreateInvite()
      setCreating(false)
      return
    }
    await navigator.clipboard.writeText(inviteUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-bg">
      <div className="animate-fade-slide text-center mb-8">
        <span className="text-5xl mb-4 block">👫</span>
        <h2 className="text-2xl font-bold text-text mb-2">
          עכשיו הזמינו את {partnerName}
        </h2>
        <p className="text-base text-text2 leading-relaxed">
          ברגע שגם {partnerName} מחובר/ת —
          <br />
          תוכלו לראות ביחד:
        </p>
      </div>

      {/* Benefits */}
      <div className="w-full max-w-sm glass-card rounded-[1.5rem] p-5 mb-6 animate-fade-slide stagger-1">
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-success">✓</span>
            <span className="text-text">כמה נשאר לכם ביחד</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-success">✓</span>
            <span className="text-text">הוצאות של מי — שלנו או שלי</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-success">✓</span>
            <span className="text-text">צ'ק-אין שבועי — 5 דקות ביחד</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-success">✓</span>
            <span className="text-text">כל אחד עם כיס אישי פרטי</span>
          </div>
        </div>
      </div>

      {/* Share buttons */}
      <div className="w-full max-w-sm space-y-3 animate-fade-slide stagger-2">
        <button
          onClick={handleShare}
          disabled={creating}
          className="w-full py-4 bg-gradient-to-r from-accent to-accent2 text-white font-bold text-lg rounded-2xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <ShareNetworkIcon size={22} weight="bold" />
          {creating ? 'יוצר הזמנה...' : 'שליחה ב-WhatsApp 💬'}
        </button>

        <button
          onClick={handleCopyLink}
          disabled={creating}
          className="w-full py-3.5 glass-card font-medium text-accent rounded-2xl flex items-center justify-center gap-2"
        >
          <LinkIcon size={18} weight="bold" />
          {copied ? 'הלינק הועתק! ✓' : 'שיתוף לינק 🔗'}
        </button>
      </div>

      {/* Privacy note */}
      <div className="w-full max-w-sm mt-6 p-4 rounded-2xl bg-card2 animate-fade-slide stagger-3">
        <div className="flex items-start gap-2">
          <LockIcon size={16} weight="duotone" className="text-text3 mt-0.5 shrink-0" />
          <p className="text-xs text-text2 leading-relaxed">
            {partnerName} לא יראה את ההוצאות האישיות שלך.
            {' '}כל אחד עם פרטיות משלו.
            {' '}אפשר לשנות הגדרות בכל שלב.
          </p>
        </div>
      </div>

      {/* Skip */}
      <button
        onClick={onSkip}
        className="mt-6 py-3 text-text2 text-sm"
      >
        אולי אחר כך ←
      </button>
    </div>
  )
}
