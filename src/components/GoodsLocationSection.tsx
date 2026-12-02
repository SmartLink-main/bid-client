import { ExternalLink, MapPin } from 'lucide-react'
import type { GoodsDetailResponse } from '../lib/goods'
import { goodsLocationLinks } from '../lib/goods-detail-display'

/** 주소를 검색어로 전달하고, 주소가 없으면 카카오 지도를 저장된 좌표로 연다. */
export default function GoodsLocationSection({ location, address, roadAddress }: {
  location: GoodsDetailResponse['location']
  address: string | null
  roadAddress?: string | null
}) {
  const links = goodsLocationLinks(location)
  const mapQuery = roadAddress?.trim() || address?.trim()
  const query = mapQuery ? encodeURIComponent(mapQuery) : ''
  const mapLinks = query ? [
    { label: '카카오 지도 보기', href: `https://map.kakao.com/link/search/${query}` },
    { label: '네이버 지도 보기', href: `https://map.naver.com/p/search/${query}` },
    { label: '구글 지도 보기', href: `https://www.google.com/maps/search/?api=1&query=${query}` },
  ] : links ? [{ label: '카카오 지도 보기', href: links.map }] : []
  return (
    <section aria-labelledby="goods-location-heading" className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      <h2 id="goods-location-heading" className="text-base font-extrabold text-slate-900">위치 확인</h2>
      <p className="mt-1 flex items-start gap-2 text-sm leading-5 text-slate-600"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{address || '주소 미확인'}</p>
      {mapLinks.length > 0 ? (
        <>
          <div className="mt-2 flex flex-wrap gap-2">
            {mapLinks.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-sm font-bold text-indigo-800">
                {label}<ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500">지도는 새 탭에서 열립니다.</p>
        </>
      ) : <p className="mt-2 text-sm text-gray-500">주소와 위치 좌표가 확인되지 않아 지도 바로가기를 제공할 수 없습니다.</p>}
    </section>
  )
}
