import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Household, HouseholdMember, HouseholdInvite } from '../lib/types'

export function useHousehold(userId: string | undefined) {
  const [household, setHousehold] = useState<Household | null>(null)
  const [members, setMembers] = useState<HouseholdMember[]>([])
  const [invite, setInvite] = useState<HouseholdInvite | null>(null)
  const [loading, setLoading] = useState(true)

  const isHousehold = household !== null

  useEffect(() => {
    if (!userId) return
    fetchHousehold()
  }, [userId])

  async function fetchHousehold() {
    if (!userId) return

    // Get membership
    const { data: memberData } = await supabase
      .from('household_members')
      .select('*, households(*)')
      .eq('user_id', userId)
      .limit(1)
      .single()

    if (memberData?.households) {
      const h = memberData.households as unknown as Household
      setHousehold(h)

      // Get all members
      const { data: allMembers } = await supabase
        .from('household_members')
        .select('*')
        .eq('household_id', h.id)

      setMembers((allMembers as HouseholdMember[]) || [])

      // Get active invite
      const { data: inviteData } = await supabase
        .from('household_invites')
        .select('*')
        .eq('household_id', h.id)
        .eq('status', 'pending')
        .limit(1)
        .single()

      setInvite(inviteData as HouseholdInvite | null)
    }

    setLoading(false)
  }

  const createHousehold = useCallback(async (name?: string) => {
    if (!userId) return null

    // Create household
    const { data: h, error: hErr } = await supabase
      .from('households')
      .insert({ name: name || 'הבית שלנו' })
      .select()
      .single()

    if (hErr || !h) return null

    // Add self as owner
    await supabase
      .from('household_members')
      .insert({ household_id: h.id, user_id: userId, role: 'owner' })

    setHousehold(h as Household)
    setMembers([{ id: '', household_id: h.id, user_id: userId, role: 'owner', joined_at: new Date().toISOString() }])

    return h as Household
  }, [userId])

  const createInvite = useCallback(async (partnerName?: string) => {
    if (!userId || !household) return null

    // Generate a short readable code
    const code = crypto.randomUUID().slice(0, 8)

    const { data, error } = await supabase
      .from('household_invites')
      .insert({
        household_id: household.id,
        invited_by: userId,
        invite_code: code,
        partner_name: partnerName || null,
      })
      .select()
      .single()

    if (error || !data) return null

    setInvite(data as HouseholdInvite)
    return data as HouseholdInvite
  }, [userId, household])

  const getInviteUrl = useCallback(() => {
    if (!invite) return null
    return `${window.location.origin}/join/${invite.invite_code}`
  }, [invite])

  const acceptInvite = useCallback(async (code: string) => {
    if (!userId) return false

    // Find the invite
    const { data: inv } = await supabase
      .from('household_invites')
      .select('*')
      .eq('invite_code', code)
      .eq('status', 'pending')
      .single()

    if (!inv) return false

    // Check not expired
    if (new Date(inv.expires_at) < new Date()) {
      await supabase
        .from('household_invites')
        .update({ status: 'expired' })
        .eq('id', inv.id)
      return false
    }

    // Join household
    const { error: joinErr } = await supabase
      .from('household_members')
      .insert({ household_id: inv.household_id, user_id: userId, role: 'member' })

    if (joinErr) return false

    // Mark invite accepted
    await supabase
      .from('household_invites')
      .update({ status: 'accepted' })
      .eq('id', inv.id)

    // Refresh
    await fetchHousehold()
    return true
  }, [userId])

  return {
    household,
    members,
    invite,
    loading,
    isHousehold,
    createHousehold,
    createInvite,
    getInviteUrl,
    acceptInvite,
  }
}
