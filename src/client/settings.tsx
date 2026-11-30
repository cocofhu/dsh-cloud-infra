import * as React from 'react'
import { Badge, Spinner } from './renderer/index.js'
import { Button, Card, Checkbox, Field, Input, RadioGroup, Table, Text, type Column } from './ui.js'
import { useT } from './i18n.js'

const { useCallback, useEffect, useState } = React

/** Document-relative, so the request follows the app's mount under any proxy prefix. */
const API_ROUTE = 'cloud-infra/api'

interface AccountView {
  id: string
  provider: string
  label?: string
  source: 'store' | 'tccli'
  defaultRegion?: string
  readonly: boolean
  tccliProfile?: string
  credential: { configured: boolean; masked?: string; detail?: string }
}

interface State {
  accounts: AccountView[]
  tccliProfiles: { name: string; region?: string; type?: string }[]
  writable: boolean
}

interface Draft {
  originalId?: string
  id: string
  label: string
  source: 'store' | 'tccli'
  defaultRegion: string
  readonly: boolean
  tccliProfile: string
  secretId: string
  secretKey: string
}

const EMPTY: Draft = { id: '', label: '', source: 'store', defaultRegion: 'ap-guangzhou', readonly: false, tccliProfile: 'default', secretId: '', secretKey: '' }

export async function api<T = Record<string, unknown>>(method: string, payload: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(API_ROUTE, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ method, ...payload }),
  })
  const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
  if (!res.ok || body.ok === false) throw new Error(body.error || `HTTP ${res.status}`)
  return body as T
}

export function SettingsCard() {
  const t = useT()
  const [state, setState] = useState<State | null>(null)
  const [error, setError] = useState('')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [busy, setBusy] = useState(false)
  const [tests, setTests] = useState<Record<string, { ok: boolean; text: string } | 'running'>>({})

  const load = useCallback(() => {
    setError('')
    api<State>('state').then(setState, (e: Error) => setError(e.message))
  }, [])
  useEffect(() => { if (!state) load() }, [state, load])

  const save = async () => {
    if (!draft) return
    setBusy(true); setError('')
    try {
      const account = { id: draft.id.trim(), provider: 'tencent', label: draft.label, source: draft.source, defaultRegion: draft.defaultRegion, readonly: draft.readonly, tccliProfile: draft.tccliProfile }
      const secret = draft.source === 'store' && (draft.secretId || draft.secretKey) ? { secretId: draft.secretId, secretKey: draft.secretKey } : undefined
      setState(await api<State>('accounts.save', { account, secret, originalId: draft.originalId }))
      setDraft(null)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async (a: AccountView) => {
    if (!window.confirm(`${t('confirm.delete', { id: a.id })}${a.source === 'store' ? t('confirm.deleteSecret') : ''}`)) return
    setBusy(true); setError('')
    try { setState(await api<State>('accounts.remove', { id: a.id, provider: a.provider })) } catch (e) { setError((e as Error).message) } finally { setBusy(false) }
  }

  const test = async (a: AccountView) => {
    setTests((s) => ({ ...s, [a.id]: 'running' }))
    try {
      const { test: r } = await api<{ test: { ok: boolean; identity?: string; error?: string } }>('accounts.test', { id: a.id, provider: a.provider })
      setTests((s) => ({ ...s, [a.id]: { ok: r.ok, text: r.ok ? t('test.ok', { identity: r.identity ?? '' }) : r.error ?? t('test.failed') } }))
    } catch (e) {
      setTests((s) => ({ ...s, [a.id]: { ok: false, text: (e as Error).message } }))
    }
  }

  const edit = (a: AccountView) => setDraft({ ...EMPTY, originalId: a.id, id: a.id, label: a.label ?? '', source: a.source, defaultRegion: a.defaultRegion ?? '', readonly: a.readonly, tccliProfile: a.tccliProfile ?? 'default' })
  const unusedProfiles = state?.tccliProfiles.filter((p) => !state.accounts.some((a) => a.source === 'tccli' && (a.tccliProfile ?? 'default') === p.name)) ?? []
  const set = (patch: Partial<Draft>) => setDraft((d) => (d ? { ...d, ...patch } : d))

  const columns: Column<AccountView>[] = [
    {
      key: 'id', header: t('col.account'),
      render: (a) => <><Text theme="strong">{a.id}</Text>{a.label ? <Text theme="label"> · {a.label}</Text> : null}</>,
    },
    {
      key: 'source', header: t('col.credential'),
      render: (a) => (
        <>
          <div>{a.source === 'store' ? t('cred.store') : `tccli:${a.tccliProfile ?? 'default'}`}{a.credential.configured && a.credential.masked ? <Text theme="label"> · {a.credential.masked}</Text> : null}</div>
          {!a.credential.configured ? <Text theme="danger">{a.credential.detail}</Text> : null}
        </>
      ),
    },
    { key: 'region', header: t('col.region'), render: (a) => <span className="ci-nowrap">{a.defaultRegion ?? <Text theme="weak">{t('region.unset')}</Text>}</span> },
    { key: 'mode', header: t('col.mode'), width: 200, render: (a) => (a.readonly ? <Badge tone="info">{t('mode.readonly')}</Badge> : <Badge tone="warning">{t('mode.writable')}</Badge>) },
    {
      key: 'test', header: t('col.test'),
      render: (a) => {
        const result = tests[a.id]
        if (result === 'running') return <><Spinner /> {t('test.running')}</>
        return result ? <Text theme={result.ok ? 'success' : 'danger'}>{result.text}</Text> : <Text theme="weak">{t('test.none')}</Text>
      },
    },
    {
      key: 'ops', header: t('col.ops'),
      render: (a) => (
        <span className="ci-nowrap">
          <Button kind="link" disabled={tests[a.id] === 'running'} onClick={() => void test(a)}>{t('op.test')}</Button>
          {state?.writable ? <Button kind="link" disabled={busy} onClick={() => edit(a)}>{t('op.edit')}</Button> : null}
          {state?.writable ? <Button kind="link" className="ci-danger" disabled={busy} onClick={() => void remove(a)}>{t('op.delete')}</Button> : null}
        </span>
      ),
    },
  ]

  return (
    <div className="ci-cfg-item ci-root">
      <Card title={t('settings.title')} subtitle={t('settings.subtitle')}>
        <div className="ci-col">
          {error ? <div className="ci-err">{error}</div> : null}
          {state && !state.writable ? <p className="ci-hint">{t('settings.unavailable')}</p> : null}
          {state || !error ? (
            <Table
              columns={columns}
              records={state?.accounts ?? []}
              recordKey={(a) => `${a.provider}/${a.id}`}
              empty={!state ? <><Spinner /> {t('settings.loading')}</> : t('settings.empty')}
            />
          ) : null}
          {draft ? (
            <div className="ci-form">
              <Field label={t('form.id')} required>
                <Input value={draft.id} placeholder="prod" onChange={(v) => set({ id: v })} />
              </Field>
              <Field label={t('form.label')}>
                <Input value={draft.label} placeholder={t('form.labelPlaceholder')} onChange={(v) => set({ label: v })} />
              </Field>
              <Field label={t('form.region')}>
                <Input value={draft.defaultRegion} placeholder="ap-guangzhou" onChange={(v) => set({ defaultRegion: v })} />
              </Field>
              <Field label={t('form.source')}>
                <RadioGroup value={draft.source} onChange={(v) => set({ source: v })}
                  options={[{ value: 'store', label: t('form.sourceStore') }, { value: 'tccli', label: t('form.sourceTccli') }]} />
              </Field>
              {draft.source === 'store' ? (
                <>
                  <Field label="SecretId">
                    <Input value={draft.secretId} autoComplete="off" placeholder={draft.originalId ? t('form.keep') : 'AKID…'} onChange={(v) => set({ secretId: v })} />
                  </Field>
                  <Field label="SecretKey">
                    <Input type="password" value={draft.secretKey} autoComplete="new-password" placeholder={draft.originalId ? t('form.keep') : ''} onChange={(v) => set({ secretKey: v })} />
                  </Field>
                </>
              ) : (
                <Field label="tccli profile">
                  <Input value={draft.tccliProfile} list="ci-tccli-profiles" onChange={(v) => set({ tccliProfile: v })} />
                  <datalist id="ci-tccli-profiles">{state?.tccliProfiles.map((p) => <option key={p.name} value={p.name} />)}</datalist>
                </Field>
              )}
              <Field label={t('form.permission')}>
                <Checkbox checked={draft.readonly} onChange={(v) => set({ readonly: v })}>{t('form.readonly')}</Checkbox>
              </Field>
              <div className="ci-btns ci-form-actions">
                <Button kind="primary" loading={busy} disabled={!draft.id.trim()} onClick={() => void save()}>{t('form.save')}</Button>
                <Button disabled={busy} onClick={() => setDraft(null)}>{t('form.cancel')}</Button>
              </div>
            </div>
          ) : state?.writable ? (
            <div className="ci-btns">
              <Button kind="primary" onClick={() => setDraft({ ...EMPTY })}>{t('form.add')}</Button>
              {unusedProfiles.map((p) => (
                <Button key={p.name} onClick={() => setDraft({ ...EMPTY, id: p.name.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/^[^a-z]+/, 'tc-') || 'tccli', source: 'tccli', tccliProfile: p.name, defaultRegion: p.region ?? '' })}>
                  {t('form.import', { name: p.name })}
                </Button>
              ))}
            </div>
          ) : null}
        </div>
      </Card>
    </div>
  )
}
