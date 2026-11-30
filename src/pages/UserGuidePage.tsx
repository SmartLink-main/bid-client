import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

const steps = [
  {
    title: '사이드바 열기',
    instructions: '첫 화면 오른쪽 위의 줄 세 개(☰) 메뉴 버튼에 마우스를 올리면 오른쪽에서 사이드바가 열립니다. 휴대전화에서는 메뉴 버튼을 누르세요.',
    image: 'sidebar',
    alt: '첫 화면 오른쪽 위의 줄 세 개 메뉴 버튼과 버튼을 가리켰을 때 열리는 사이드바에 빨간 테두리가 표시되어 있습니다.',
  },
  {
    title: '경매 물건 찾기',
    instructions: '첫 화면의 검색칸을 누르고 찾고 싶은 지역이나 물건을 적으세요. 예를 들어 ‘강남구 아파트’를 적고, 컴퓨터에서는 엔터(Enter) 키를, 휴대전화에서는 자판의 검색 키를 누르세요.',
    image: 'search',
    alt: '첫 화면의 검색칸에 강남구 아파트가 입력되어 있고 검색칸에 빨간 테두리가 표시되어 있습니다.',
    href: '/',
    link: '첫 화면에서 검색하기',
  },
  {
    title: '물건 자세히 보기',
    instructions: '검색 결과에서 주소, 날짜, 가격을 살펴보세요. 궁금한 물건이 있으면 그 물건의 ‘상세보기’ 버튼을 누르세요.',
    image: 'results',
    alt: '검색 결과 예시에서 보라색 상세보기 버튼에 빨간 테두리가 표시되어 있습니다.',
  },
  {
    title: '경매 날짜 확인하기',
    instructions: '‘경매 공고 일정’ 화면에서 달력의 날짜를 누르면 그날의 공고를 볼 수 있어요. 다른 달을 보려면 달력 위의 왼쪽 또는 오른쪽 화살표를 누르세요.',
    image: 'calendar',
    alt: '경매 공고 일정 달력에서 공고가 있는 날짜에 빨간 테두리가 표시되어 있습니다.',
    href: '/schedules',
    link: '경매 공고 일정 열기',
  },
]

const linkStyle = 'inline-flex min-h-12 items-center rounded-lg px-4 py-2 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700'

export default function UserGuidePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <Layout>
      <div className="w-full bg-slate-50 px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-4xl">
          <header className="mb-8">
            <h1 className="text-4xl font-extrabold text-slate-950">이용안내</h1>
            <p className="mt-4 break-keep text-lg leading-8 text-slate-700">
              빨간 테두리를 따라 사이드바를 열고, 경매 물건과 일정을 확인해 보세요.
              화면 속 물건과 날짜는 안내용 예시입니다.
            </p>
          </header>
          <ol className="space-y-6">
            {steps.map((step, index) => {
              const image = `${import.meta.env.BASE_URL}guide/${step.image}.png`
              return (
                <li key={step.image} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-8">
                  <h2 className="break-keep text-2xl font-extrabold text-slate-950 sm:text-3xl">
                    {index + 1}. {step.title}
                  </h2>
                  <p className="mt-3 break-keep text-lg leading-8 text-slate-800 sm:text-xl sm:leading-9">
                    {step.instructions}
                  </p>
                  <figure className="mt-5">
                    <img src={image} alt={step.alt} className="block h-auto w-full rounded-lg border border-slate-200" />
                    <figcaption className="mt-2">
                      <a href={image} target="_blank" rel="noopener noreferrer" className={`${linkStyle} text-indigo-800 underline underline-offset-4`}>
                        화면 크게 보기 (새 창)
                        <span className="sr-only"> · {step.title}</span>
                      </a>
                    </figcaption>
                  </figure>
                  {step.href && (
                    <Link to={step.href} className={`${linkStyle} mt-3 bg-indigo-700 text-white hover:bg-indigo-800`}>
                      {step.link}
                    </Link>
                  )}
                </li>
              )
            })}
          </ol>
          <p className="mt-8 flex flex-wrap items-center gap-2 text-lg text-slate-800">
            도움이 필요하신가요?
            <Link to="/support" className={`${linkStyle} text-indigo-800 underline underline-offset-4`}>
              1:1 문의하기
            </Link>
            <span className="text-slate-600">로그인 후 이용할 수 있어요.</span>
          </p>
        </div>
      </div>
    </Layout>
  )
}
