import { useEffect, useState, type ReactNode } from 'react'

interface GoodsAiSummaryProps {
  priceLabel: string
  price: string
  dateLabel: string
  date: string
  tenantCount: number
  specialCondition: string
  favoriteAction?: ReactNode
}

export default function GoodsAiSummary({ priceLabel, price, dateLabel, date, tenantCount, specialCondition, favoriteAction }: GoodsAiSummaryProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready'>('idle')

  useEffect(() => {
    if (status !== 'loading') return

    const timer = window.setTimeout(() => setStatus('ready'), 2000)
    return () => window.clearTimeout(timer)
  }, [status])

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-start gap-2">
        <button
          type="button"
          onClick={() => setStatus('loading')}
          disabled={status !== 'idle'}
          aria-expanded={status === 'ready'}
          aria-controls="goods-ai-summary"
          className="inline-flex items-center justify-center rounded-lg border border-indigo-600 bg-indigo-600 px-3 py-2 text-sm font-extrabold whitespace-nowrap text-white enabled:hover:bg-indigo-700 disabled:opacity-70"
        >
          {status === 'loading' ? '요약 중…' : 'AI 요약 보기'}
        </button>
        {favoriteAction}
      </div>
      <div id="goods-ai-summary" role="status" className="text-sm leading-relaxed text-slate-600">
        {status === 'loading' && <p className="mt-2">매물 정보를 정리하는 중입니다…</p>}
        {status === 'ready' && (
          <div className="mt-2 space-y-2 break-words">
            <p>{priceLabel}은 {price}, {dateLabel}은 {date}입니다.</p>
            <p>{tenantCount > 0 ? `수집된 점유·임대차 정보는 ${tenantCount}건입니다.` : '점유·임대차 정보는 미확인입니다.'}</p>
            <p className="whitespace-pre-line"><strong>특별매각조건</strong>{' '}{specialCondition}</p>
          </div>
        )}
      </div>
    </div>
  )
}
