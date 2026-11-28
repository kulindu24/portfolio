function ScreenUI({ accent }) {
  return (
    <div className="flex h-full w-full flex-col gap-1 p-1.5">
      <div className="flex items-center gap-1">
        <span className="h-1 w-1 rounded-full bg-red-400/70" />
        <span className="h-1 w-1 rounded-full bg-yellow-400/70" />
        <span className="h-1 w-1 rounded-full bg-green-400/70" />
      </div>
      <div className="h-1.5 w-2/3 rounded-full" style={{ background: accent, opacity: 0.8 }} />
      <div className="h-1 w-full rounded-full bg-white/10" />
      <div className="mt-0.5 grid grid-cols-3 gap-1">
        <div className="h-4 rounded-sm" style={{ background: accent, opacity: 0.25 }} />
        <div className="h-4 rounded-sm bg-white/10" />
        <div className="h-4 rounded-sm" style={{ background: accent, opacity: 0.15 }} />
      </div>
    </div>
  )
}

export function LaptopMockup({ accent }) {
  return (
    <div className="flex h-full w-full items-center justify-center p-2">
      <div className="w-full max-w-[130px]">
        <div className="rounded-t-md border border-[var(--border-color)] bg-[#0a0f1f] p-1">
          <div className="h-12 overflow-hidden rounded-sm bg-[#060a16]">
            <ScreenUI accent={accent} />
          </div>
        </div>
        <div className="h-1 rounded-b-md border border-t-0 border-[var(--border-color)] bg-[#141b2e]" />
      </div>
    </div>
  )
}

export function TabletMockup({ accent }) {
  return (
    <div className="flex h-full w-full items-center justify-center p-2">
      <div className="w-[80px] rounded-lg border border-[var(--border-color)] bg-[#0a0f1f] p-1">
        <div className="h-16 overflow-hidden rounded-sm bg-[#060a16]">
          <ScreenUI accent={accent} />
        </div>
      </div>
    </div>
  )
}

export function MonitorMockup({ accent }) {
  return (
    <div className="flex h-full w-full items-center justify-center p-2">
      <div className="w-full max-w-[130px]">
        <div className="rounded-md border border-[var(--border-color)] bg-[#0a0f1f] p-1">
          <div className="h-12 overflow-hidden rounded-sm bg-[#060a16]">
            <ScreenUI accent={accent} />
          </div>
        </div>
        <div className="mx-auto h-1.5 w-4 bg-[#141b2e]" />
        <div className="mx-auto h-1 w-10 rounded-full bg-[#141b2e]" />
      </div>
    </div>
  )
}
