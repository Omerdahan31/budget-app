import { useCallback } from 'react'
import { WelcomeScreen } from './WelcomeScreen'
import { ModeSelect } from './ModeSelect'
import { SoloIntent } from './solo/SoloIntent'
import { SoloProfile } from './solo/SoloProfile'
import { FamilyProfile } from './family/FamilyProfile'
import { FamilyIntent } from './family/FamilyIntent'
import { PartnerInvite } from './family/PartnerInvite'
import { PathSelect } from './shared/PathSelect'
import { DemoMode } from './shared/DemoMode'
import { ManualFirst } from './shared/ManualFirst'
import { FirstValue } from './shared/FirstValue'
import { useOnboarding } from '../../hooks/useOnboarding'
import { useHousehold } from '../../hooks/useHousehold'
import type { OnboardingMode, SoloIntent as SoloIntentType, FamilyIntent as FamilyIntentType, OnboardingPath, CategoryKey } from '../../lib/types'

interface OnboardingProps {
  userId: string
  displayName: string | null
  onComplete: () => void
  onLogin: () => void
  onAddTransaction: (amount: number, category: CategoryKey, description: string) => Promise<void>
}

export function Onboarding({ userId, displayName, onComplete, onLogin, onAddTransaction }: OnboardingProps) {
  const ob = useOnboarding(userId)
  const hh = useHousehold(userId)

  // ── Handlers ──

  const handleMode = useCallback(async (mode: OnboardingMode) => {
    await ob.setMode(mode)
  }, [ob.setMode])

  const handleSoloIntent = useCallback(async (intent: SoloIntentType) => {
    await ob.setIntent(intent)
  }, [ob.setIntent])

  const handleSoloProfile = useCallback(async (data: { salary: number; goalType?: string; goalAmount?: number }) => {
    await ob.setProfile({
      displayName: displayName || undefined,
      salary: data.salary,
      goalType: data.goalType,
      goalAmount: data.goalAmount,
    })
  }, [ob.setProfile, displayName])

  const handleFamilyProfile = useCallback(async (data: {
    displayName: string; partnerName: string; salary: number; partnerSalary?: number; numChildren: number
  }) => {
    await ob.setProfile({
      displayName: data.displayName,
      partnerName: data.partnerName,
      salary: data.salary,
      partnerSalary: data.partnerSalary,
      numChildren: data.numChildren,
    })
  }, [ob.setProfile])

  const handleFamilyIntent = useCallback(async (intent: FamilyIntentType) => {
    await ob.setIntent(intent)
  }, [ob.setIntent])

  const handlePath = useCallback(async (path: OnboardingPath) => {
    await ob.setPath(path)
    if (path === 'bank') {
      // Bank connection not implemented yet — go to demo instead
      await ob.advanceTo('first_value')
    }
  }, [ob.setPath, ob.advanceTo])

  const handleDemoConnect = useCallback(async () => {
    // Would go to bank connect — for now just advance
    await ob.advanceTo('first_value')
  }, [ob.advanceTo])

  const handleDemoSkip = useCallback(async () => {
    await ob.advanceTo('first_value')
  }, [ob.advanceTo])

  const handleManualAdd = useCallback(async (amount: number, category: CategoryKey, description: string) => {
    await onAddTransaction(amount, category, description)
    await ob.advanceTo('first_value')
  }, [onAddTransaction, ob.advanceTo])

  const handleFirstValueNext = useCallback(async () => {
    if (ob.mode === 'family') {
      // Create household + invite before showing invite screen
      if (!hh.household) {
        const household = await hh.createHousehold()
        if (household) {
          await hh.createInvite(ob.profile.partnerName)
        }
      }
      await ob.advanceTo('invite_shown')
    } else {
      await ob.completeOnboarding()
      onComplete()
    }
  }, [ob.mode, ob.advanceTo, ob.completeOnboarding, ob.profile.partnerName, hh, onComplete])

  const handleInviteCreate = useCallback(async () => {
    if (!hh.household) {
      const household = await hh.createHousehold()
      if (household) {
        await hh.createInvite(ob.profile.partnerName)
      }
    } else if (!hh.invite) {
      await hh.createInvite(ob.profile.partnerName)
    }
  }, [hh, ob.profile.partnerName])

  const handleInviteSkip = useCallback(async () => {
    await ob.completeOnboarding()
    onComplete()
  }, [ob.completeOnboarding, onComplete])

  const handleBack = useCallback(async (toState: string) => {
    await ob.advanceTo(toState as any)
  }, [ob.advanceTo])

  // ── Loading ──

  if (ob.loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-bg">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  // ── State Machine Render ──

  // Welcome
  if (ob.state === 'welcome') {
    return <WelcomeScreen onStart={() => ob.advanceTo('registered')} onLogin={onLogin} />
  }

  // Registered — mode selection
  if (ob.state === 'registered') {
    return <ModeSelect onSelect={handleMode} />
  }

  // Mode selected — diverge
  if (ob.state === 'mode_selected') {
    if (ob.mode === 'solo') {
      // Solo: Intent first
      return <SoloIntent onSelect={handleSoloIntent} />
    } else {
      // Family: Profile first
      return (
        <FamilyProfile
          displayName={displayName}
          onSubmit={handleFamilyProfile}
          onBack={() => handleBack('registered')}
        />
      )
    }
  }

  // Solo: Intent set → Profile
  if (ob.state === 'intent_set' && ob.mode === 'solo') {
    return (
      <SoloProfile
        intent={ob.intent as SoloIntentType}
        onSubmit={handleSoloProfile}
        onBack={() => handleBack('mode_selected')}
      />
    )
  }

  // Family: Profile done → Intent
  if (ob.state === 'profile_done' && ob.mode === 'family') {
    return (
      <FamilyIntent
        userName={ob.profile.displayName || displayName || ''}
        partnerName={ob.profile.partnerName || ''}
        onSelect={handleFamilyIntent}
      />
    )
  }

  // Both: After profile+intent → Path select
  if (ob.state === 'intent_set' && ob.mode === 'family') {
    return (
      <PathSelect
        displayName={ob.profile.displayName || displayName}
        onSelect={handlePath}
      />
    )
  }

  if (ob.state === 'profile_done' && ob.mode === 'solo') {
    return (
      <PathSelect
        displayName={ob.profile.displayName || displayName}
        onSelect={handlePath}
      />
    )
  }

  // Path chosen — show the chosen path
  if (ob.state === 'path_chosen') {
    if (ob.path === 'demo') {
      return <DemoMode onConnect={handleDemoConnect} onSkip={handleDemoSkip} />
    }
    if (ob.path === 'manual') {
      return (
        <ManualFirst
          onAdd={handleManualAdd}
          onBack={() => handleBack(ob.mode === 'solo' ? 'profile_done' : 'intent_set')}
        />
      )
    }
    // Bank path → for now, skip to first value (Open Banking not implemented)
  }

  // First Value
  if (ob.state === 'first_value') {
    return (
      <FirstValue
        mode={ob.mode || 'solo'}
        intent={ob.intent}
        displayName={ob.profile.displayName || displayName}
        partnerName={ob.profile.partnerName || null}
        salary={ob.profile.salary || 10000}
        partnerSalary={ob.profile.partnerSalary}
        goalType={ob.profile.goalType}
        goalAmount={ob.profile.goalAmount}
        onNext={handleFirstValueNext}
      />
    )
  }

  // Partner invite (family only)
  if (ob.state === 'invite_shown') {
    return (
      <PartnerInvite
        partnerName={ob.profile.partnerName || 'בן/בת הזוג'}
        inviteUrl={hh.getInviteUrl()}
        onCreateInvite={handleInviteCreate}
        onSkip={handleInviteSkip}
      />
    )
  }

  // Completed — shouldn't reach here (App.tsx handles it)
  return null
}
