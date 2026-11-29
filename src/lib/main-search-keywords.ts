const keywordTypos: ReadonlyMap<string, string> = new Map([
  // Property usage
  ['아파드', '아파트'],
  ['아파타', '아파트'],
  ['아팟트', '아파트'],
  ['다새대', '다세대'],
  ['다세데', '다세대'],
  ['오피스탤', '오피스텔'],
  ['오피스텰', '오피스텔'],
  ['단독주텍', '단독주택'],
  ['다가구주텍', '다가구주택'],
  ['연립주텍', '연립주택'],
  ['아파트형공쟝', '아파트형공장'],
  ['다세대주텍', '다세대주택'],
  ['전원주텍', '전원주택'],
  ['상까', '상가'],
  ['근린상까', '근린상가'],
  ['근린생활시셜', '근린생활시설'],
  ['창꼬', '창고'],
  ['공쟝', '공장'],
  ['주유쇼', '주유소'],
  ['중장뷔', '중장비'],
  ['자동챠', '자동차'],

  // Regions and address names
  ['서을', '서울'],
  ['경긷도', '경기도'],
  ['강남굳', '강남구'],
  ['송파굳', '송파구'],
  ['영등포굳', '영등포구'],
  ['수원싀', '수원시'],
  ['성남싀', '성남시'],
  ['분당굳', '분당구'],
  ['해운대굳', '해운대구'],
  ['역삼돋', '역삼동'],
  ['테헤란료', '테헤란로'],

  // Courts and divisions
  ['지방벙원', '지방법원'],
  ['지방법웜', '지방법원'],
  ['서울중앙지방벙원', '서울중앙지방법원'],
  ['서울중앙지방법웜', '서울중앙지방법원'],
  ['수원지방벙원', '수원지방법원'],
  ['인천지방벙원', '인천지방법원'],
  ['부산지방벙원', '부산지방법원'],
  ['성남지웜', '성남지원'],
  ['경매걔', '경매계'],
])

export function correctMainSearchKeywords(query: string): string {
  return query.replace(/[\p{L}\p{M}\p{N}_]+/gu, (word) => {
    const replacement = keywordTypos.get(word)
    if (replacement) return replacement

    // Only read a misspelled case marker between a year and a serial number.
    return word.replace(/^(\d{4})타[겅걍](\d+)$/, '$1타경$2')
  })
}
