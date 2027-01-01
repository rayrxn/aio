export type Plan = {
  task: string
  skills: { name: string; reason: string }[]
  etaMinutes: number
  advice: string
  at: number
}
export type Run = { startedAt: number; endedAt: number | null }
export type Limit = { kind: string; percent: number; resetsAt: number | null; perHour: number | null }
export type SkillItem = { name: string; description: string; group: string }
export type View = { tab: 'home' | 'tasks' | 'skills' | 'stats' | 'plans' | 'settings'; query: string; group: string | null; picked: string[]; source: 'mine' | 'library' | 'switch'; category: string | null; chosen: number[]; shown: number; isWide: boolean }
export type Done = { task: string; ms: number; usd: number | null }
export type PlanId = 'pro' | 'max' | 'ultra'
export type Settings = { plan: 'auto' | PlanId; notify: boolean; stopAt: number; lang: 'auto' | 'id' | 'en'; saver: 'off' | 'low' | 'balance' | 'strict' }
export type ToolGroup = { server: string; names: string[]; tokens: number }
export type Cost = { session: number | null; turnStart: number | null }
export type Queue = { task: string; turnId: string | null }
export type Activity = { label: string; steps: number; files: string[] }
export type Day = { day: string; used: number }
export type Saved = { todos: string[]; days: Day[]; skillUse: Record<string, number>; costDays: { day: string; usd: number }[]; weeks: number[]; hits: number[]; settings: Settings; mcpUse: Record<string, number>; mcpKeep: string[]; skillsOff: string[]; skillsOn: string[]; pluginsOff: string[] }
export type PluginRow = { id: string; isOn: boolean }
export type Usage = { limits: Limit[]; context: number | null }

declare module 'claude-code' {
  interface PluginState {
    'skill-pilot': {
      plan: Shaped<Plan | null>
      loaded: Shaped<string[]>
      run: Shaped<Run | null>
      usage: Shaped<Usage>
      now: Shaped<number>
      catalog: Shaped<SkillItem[]>
      view: Shaped<View>
      modes: Shaped<string[]>
      history: Shaped<Done[]>
      activity: Shaped<Activity>
      saved: Shaped<Saved>
      taskDraft: Shaped<string>
      cost: Shaped<Cost>
      queue: Shaped<Queue | null>
      account: Shaped<PlanId | null>
      servers: Shaped<string[]>
      tools: Shaped<ToolGroup[]>
      idea: Shaped<string>
      plugins: Shaped<PluginRow[]>
      listed: Shaped<string[]>
      notes: Shaped<Record<string, string>>
      trimmed: Shaped<number>
      parts: Shaped<{ name: string; tokens: number }[]>
    }
  }
}
