'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Save, Store, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type SettingsForm = {
  businessName: string
  contactPhone: string
  contactEmail: string
  contactAddress: string
  whatsappNumber: string
  freeShippingThreshold: string
  codEnabled: boolean
  codCharge: string
  announcementMessage: string
  ownerName: string
  socialFacebook: string
  socialInstagram: string
  socialTwitter: string
  socialLinkedIn: string
  ownerTitle: string
  ownerBio: string
  ownerStory: string
  ownerImageUrl: string
  ownerAchievements: string
  shiprocketEnabled: boolean
  shiprocketEmail: string
  shiprocketApiKey: string
  shiprocketChannelId: string
  shiprocketApiKeyConfigured: boolean
  phonepeEnabled: boolean
  phonepeEnv: string
  phonepeMerchantId: string
  phonepeClientId: string
  phonepeClientSecret: string
  phonepeClientSecretConfigured: boolean
  homeHeroFirstLine: string
  homeHeroSecondLine: string
  homeHeroDescription: string
  homeFeaturedTitle: string
  homeFeaturedDescription: string
  homeFeaturedVisible: boolean
  homeVideosVisible: boolean
}

const emptyForm: SettingsForm = {
  businessName: 'MORJAL Enterprises', contactPhone: '', contactEmail: '', contactAddress: 'Kaprain, Bundi, Rajasthan – 323301, India',
  whatsappNumber: '', freeShippingThreshold: '1000', codEnabled: true, codCharge: '49', announcementMessage: '',
  ownerName: '', ownerTitle: '', ownerBio: '', ownerStory: '', ownerImageUrl: '', ownerAchievements: '',
  socialFacebook: '', socialInstagram: '', socialTwitter: '', socialLinkedIn: '',
  shiprocketEnabled: false, shiprocketEmail: '', shiprocketApiKey: '', shiprocketChannelId: '', shiprocketApiKeyConfigured: false,
  phonepeEnabled: false, phonepeEnv: 'sandbox', phonepeMerchantId: '', phonepeClientId: '', phonepeClientSecret: '', phonepeClientSecretConfigured: false,
  homeHeroFirstLine: '', homeHeroSecondLine: '', homeHeroDescription: '', homeFeaturedTitle: '', homeFeaturedDescription: '', homeFeaturedVisible: true, homeVideosVisible: true,
}

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SettingsForm>(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(async (response) => {
        const data = await response.json()
        if (!response.ok) throw new Error(data.error || 'Unable to load settings')
        setForm({
          businessName: data.businessName || 'MORJAL Enterprises',
          contactPhone: data.contactPhone || '', contactEmail: data.contactEmail || '',
          contactAddress: data.contactAddress || '', whatsappNumber: data.whatsappNumber || '',
          freeShippingThreshold: String(data.freeShippingThreshold ?? 1000),
          codEnabled: data.codEnabled ?? true, codCharge: String(data.codCharge ?? 49), announcementMessage: data.announcementMessage || '',
          ownerName: data.ownerName || '', ownerTitle: data.ownerTitle || '',
          ownerBio: data.ownerBio || '', ownerStory: data.ownerStory || '',
          ownerImageUrl: data.ownerImageUrl || '', ownerAchievements: data.ownerAchievements || '',
          socialFacebook: data.socialFacebook || '', socialInstagram: data.socialInstagram || '',
          socialTwitter: data.socialTwitter || '', socialLinkedIn: data.socialLinkedIn || '',
          shiprocketEnabled: data.shiprocketEnabled ?? false,
          shiprocketEmail: data.shiprocketEmail || '',
          shiprocketApiKey: '',
          shiprocketChannelId: data.shiprocketChannelId || '',
          shiprocketApiKeyConfigured: data.shiprocketApiKeyConfigured ?? false,
          phonepeEnabled: data.phonepeEnabled ?? false,
          phonepeEnv: data.phonepeEnv || 'sandbox',
          phonepeMerchantId: data.phonepeMerchantId || '',
          phonepeClientId: data.phonepeClientId || '',
          phonepeClientSecret: '',
          phonepeClientSecretConfigured: data.phonepeClientSecretConfigured ?? false,
          homeHeroFirstLine: data.homeHeroFirstLine || '',
          homeHeroSecondLine: data.homeHeroSecondLine || '',
          homeHeroDescription: data.homeHeroDescription || '',
          homeFeaturedTitle: data.homeFeaturedTitle || '',
          homeFeaturedDescription: data.homeFeaturedDescription || '',
          homeFeaturedVisible: data.homeFeaturedVisible ?? true,
          homeVideosVisible: data.homeVideosVisible ?? true,
        })
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to load settings'))
      .finally(() => setLoading(false))
  }, [])

  const update = (field: keyof SettingsForm, value: string | boolean) => setForm((current) => ({ ...current, [field]: value }))

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setNotice('')
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, freeShippingThreshold: Number(form.freeShippingThreshold) }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Unable to save settings')
      setForm((current) => ({ ...current, shiprocketApiKey: '', shiprocketApiKeyConfigured: data.shiprocketApiKeyConfigured ?? current.shiprocketApiKeyConfigured }))
      setNotice('Store settings saved successfully.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save settings')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-background-light py-8">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mb-6 flex items-center gap-3">
          <Link href="/admin"><Button variant="outline" size="icon" aria-label="Back to dashboard"><ArrowLeft className="h-4 w-4" /></Button></Link>
          <div><p className="text-sm font-medium text-navy/60">Admin</p><h1 className="text-2xl font-bold text-navy">Store settings</h1></div>
        </div>
        {error && <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>}
        {notice && <div role="status" className="mb-4 rounded-xl border border-green-200 bg-green-50 p-3 text-green-700">{notice}</div>}
        {loading ? <p className="py-12 text-center text-navy">Loading settings…</p> : (
          <form onSubmit={save} className="space-y-6">
            <Card>
              <CardHeader id="homepage"><CardTitle>Homepage content</CardTitle></CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div><Label htmlFor="homeHeroFirstLine">Hero first line</Label><Input id="homeHeroFirstLine" value={form.homeHeroFirstLine} onChange={(e) => update('homeHeroFirstLine', e.target.value)} placeholder="The right safety gear." /></div>
                <div><Label htmlFor="homeHeroSecondLine">Hero highlighted line</Label><Input id="homeHeroSecondLine" value={form.homeHeroSecondLine} onChange={(e) => update('homeHeroSecondLine', e.target.value)} placeholder="Ready for work." /></div>
                <div className="md:col-span-2"><Label htmlFor="homeHeroDescription">Hero description</Label><Textarea id="homeHeroDescription" value={form.homeHeroDescription} onChange={(e) => update('homeHeroDescription', e.target.value)} rows={3} /></div>
                <div><Label htmlFor="homeFeaturedTitle">Featured products title</Label><Input id="homeFeaturedTitle" value={form.homeFeaturedTitle} onChange={(e) => update('homeFeaturedTitle', e.target.value)} placeholder="Popular picks" /></div>
                <div className="md:col-span-2"><Label htmlFor="homeFeaturedDescription">Featured products description</Label><Textarea id="homeFeaturedDescription" value={form.homeFeaturedDescription} onChange={(e) => update('homeFeaturedDescription', e.target.value)} rows={2} /></div>
                <label className="flex items-center gap-3"><input type="checkbox" checked={form.homeFeaturedVisible} onChange={(e) => update('homeFeaturedVisible', e.target.checked)} className="h-4 w-4 accent-[#073B82]" /><span className="text-sm font-medium text-navy">Show featured products section</span></label>
                <label className="flex items-center gap-3"><input type="checkbox" checked={form.homeVideosVisible} onChange={(e) => update('homeVideosVisible', e.target.checked)} className="h-4 w-4 accent-[#073B82]" /><span className="text-sm font-medium text-navy">Show homepage videos section</span></label>
                <p className="text-xs text-gray-500 md:col-span-2">Leave copy fields blank to keep the current MORJAL storefront wording. Banner images remain managed under Homepage Banners.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Store className="h-5 w-5" />Store & contact</CardTitle></CardHeader>
              <CardContent className="grid min-w-0 gap-4 sm:grid-cols-2">
                <div><Label htmlFor="businessName">Business name</Label><Input id="businessName" value={form.businessName} onChange={(e) => update('businessName', e.target.value)} required /></div>
                <div><Label htmlFor="contactPhone">Phone number 1</Label><Input id="contactPhone" type="tel" value={form.contactPhone} onChange={(e) => update('contactPhone', e.target.value)} /></div>
                <div><Label htmlFor="whatsappNumber">Phone number 2 / WhatsApp</Label><Input id="whatsappNumber" type="tel" value={form.whatsappNumber} onChange={(e) => update('whatsappNumber', e.target.value)} /></div>
                <div><Label htmlFor="contactEmail">Email</Label><Input id="contactEmail" type="email" value={form.contactEmail} onChange={(e) => update('contactEmail', e.target.value)} /></div>
                <div><Label htmlFor="whatsappNumber">WhatsApp number</Label><Input id="whatsappNumber" value={form.whatsappNumber} onChange={(e) => update('whatsappNumber', e.target.value)} /></div>
                <div className="md:col-span-2"><Label htmlFor="contactAddress">Business address</Label><Textarea id="contactAddress" value={form.contactAddress} onChange={(e) => update('contactAddress', e.target.value)} rows={2} /></div>
                <div><Label htmlFor="freeShippingThreshold">Free shipping threshold (₹)</Label><Input id="freeShippingThreshold" type="number" min="0" step="1" value={form.freeShippingThreshold} onChange={(e) => update('freeShippingThreshold', e.target.value)} required /></div>
                <div><Label htmlFor="codCharge">COD charge (₹)</Label><Input id="codCharge" type="number" min="0" step="1" value={form.codCharge} onChange={(e) => update('codCharge', e.target.value)} /></div>
                <div className="flex items-center gap-3 pt-6"><input id="codEnabled" type="checkbox" checked={form.codEnabled} onChange={(e) => update('codEnabled', e.target.checked)} className="h-4 w-4 accent-[#073B82]" /><Label htmlFor="codEnabled">Enable Cash on Delivery</Label></div>
                <div className="md:col-span-2"><Label htmlFor="announcementMessage">Announcement bar message</Label><Input id="announcementMessage" value={form.announcementMessage} onChange={(e) => update('announcementMessage', e.target.value)} placeholder="Optional message shown above the site header" /></div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><UserRound className="h-5 w-5" />Owner profile</CardTitle></CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div><Label htmlFor="ownerName">Name</Label><Input id="ownerName" value={form.ownerName} onChange={(e) => update('ownerName', e.target.value)} /></div>
                <div><Label htmlFor="ownerTitle">Title</Label><Input id="ownerTitle" value={form.ownerTitle} onChange={(e) => update('ownerTitle', e.target.value)} /></div>
                <div className="md:col-span-2"><Label htmlFor="ownerImageUrl">Photo URL</Label><Input id="ownerImageUrl" value={form.ownerImageUrl} onChange={(e) => update('ownerImageUrl', e.target.value)} placeholder="https://example.com/photo.jpg" /></div>
                <div className="md:col-span-2"><Label htmlFor="ownerBio">Short bio</Label><Textarea id="ownerBio" value={form.ownerBio} onChange={(e) => update('ownerBio', e.target.value)} rows={3} /></div>
                <div className="md:col-span-2"><Label htmlFor="ownerStory">Company story</Label><Textarea id="ownerStory" value={form.ownerStory} onChange={(e) => update('ownerStory', e.target.value)} rows={5} /></div>
                <div className="md:col-span-2"><Label htmlFor="ownerAchievements">Achievements (one per line)</Label><Textarea id="ownerAchievements" value={form.ownerAchievements} onChange={(e) => update('ownerAchievements', e.target.value)} rows={4} placeholder="Award 1&#10;Award 2&#10;Award 3" /></div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Social profiles</CardTitle></CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div><Label htmlFor="socialFacebook">Facebook URL</Label><Input id="socialFacebook" type="url" value={form.socialFacebook} onChange={(e) => update('socialFacebook', e.target.value)} /></div>
                <div><Label htmlFor="socialInstagram">Instagram URL</Label><Input id="socialInstagram" type="url" value={form.socialInstagram} onChange={(e) => update('socialInstagram', e.target.value)} /></div>
                <div><Label htmlFor="socialTwitter">X / Twitter URL</Label><Input id="socialTwitter" type="url" value={form.socialTwitter} onChange={(e) => update('socialTwitter', e.target.value)} /></div>
                <div><Label htmlFor="socialLinkedIn">LinkedIn URL</Label><Input id="socialLinkedIn" type="url" value={form.socialLinkedIn} onChange={(e) => update('socialLinkedIn', e.target.value)} /></div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Shiprocket Integration</CardTitle></CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2 flex items-center gap-3">
                  <input id="shiprocketEnabled" type="checkbox" checked={form.shiprocketEnabled} onChange={(e) => update('shiprocketEnabled', e.target.checked)} className="h-4 w-4 accent-[#073B82]" />
                  <Label htmlFor="shiprocketEnabled">Enable Shiprocket for order shipping</Label>
                </div>
                <div><Label htmlFor="shiprocketEmail">Shiprocket Email</Label><Input id="shiprocketEmail" type="email" value={form.shiprocketEmail} onChange={(e) => update('shiprocketEmail', e.target.value)} placeholder="your@email.com" /></div>
                <div><Label htmlFor="shiprocketApiKey">Shiprocket API password</Label><Input id="shiprocketApiKey" type="password" autoComplete="new-password" value={form.shiprocketApiKey} onChange={(e) => update('shiprocketApiKey', e.target.value)} placeholder={form.shiprocketApiKeyConfigured ? 'Saved securely — leave blank to keep' : 'Enter Shiprocket password'} /><p className="mt-1 text-xs text-gray-500">{form.shiprocketApiKeyConfigured ? 'A credential is saved; it is never sent back to this page.' : 'Required to enable Shiprocket.'}</p></div>
                <div className="md:col-span-2"><Label htmlFor="shiprocketChannelId">Channel ID (Optional)</Label><Input id="shiprocketChannelId" value={form.shiprocketChannelId} onChange={(e) => update('shiprocketChannelId', e.target.value)} placeholder="Your Shiprocket channel ID" /></div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>PhonePe Payment Gateway</CardTitle></CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2 flex items-center gap-3">
                  <input id="phonepeEnabled" type="checkbox" checked={form.phonepeEnabled} onChange={(e) => update('phonepeEnabled', e.target.checked)} className="h-4 w-4 accent-[#073B82]" />
                  <Label htmlFor="phonepeEnabled">Enable PhonePe online payments</Label>
                </div>
                <div>
                  <Label htmlFor="phonepeEnv">Environment</Label>
                  <select id="phonepeEnv" className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2" value={form.phonepeEnv} onChange={(e) => update('phonepeEnv', e.target.value)}>
                    <option value="sandbox">Sandbox (test)</option>
                    <option value="production">Production</option>
                  </select>
                </div>
                <div><Label htmlFor="phonepeMerchantId">Merchant ID</Label><Input id="phonepeMerchantId" value={form.phonepeMerchantId} onChange={(e) => update('phonepeMerchantId', e.target.value)} placeholder="e.g. MXXXXXXXXXX" /></div>
                <div><Label htmlFor="phonepeClientId">Client ID</Label><Input id="phonepeClientId" value={form.phonepeClientId} onChange={(e) => update('phonepeClientId', e.target.value)} /></div>
                <div><Label htmlFor="phonepeClientSecret">Client Secret</Label><Input id="phonepeClientSecret" type="password" autoComplete="new-password" value={form.phonepeClientSecret} onChange={(e) => update('phonepeClientSecret', e.target.value)} placeholder={form.phonepeClientSecretConfigured ? 'Saved securely — leave blank to keep' : 'Enter Client Secret'} /><p className="mt-1 text-xs text-gray-500">{form.phonepeClientSecretConfigured ? 'A Client Secret is saved; it is never sent back to this page.' : 'V2 OAuth credentials from PhonePe Developer Settings.'}</p></div>
                <div className="md:col-span-2 rounded-lg bg-blue-50 p-3 text-xs text-blue-900">
                  Status: {form.phonepeEnabled ? 'Enabled' : 'Disabled'} · Mode: {form.phonepeEnv === 'production' ? 'Production' : 'Sandbox'}
                  {process.env.NODE_ENV === 'production' ? '' : ' · Env vars PHONEPE_* override these settings when set.'}
                </div>
              </CardContent>
            </Card>
            <div className="flex justify-end"><Button type="submit" disabled={saving}><Save className="mr-2 h-4 w-4" />{saving ? 'Saving…' : 'Save settings'}</Button></div>
          </form>
        )}
      </div>
    </div>
  )
}
