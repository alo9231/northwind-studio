import type { Category, ListQuery, ListResult, Post } from '~/types/post'

const titles = ['신규 웹사이트 오픈 안내', '디자인 시스템 v2 공개', '2026 연말 휴무 안내', '모바일 앱 리뉴얼 사례', '접근성 인증 마크 획득', '개발자 채용 설명회', '서버 점검 안내', 'Nuxt 4 마이그레이션 후기', '고객사 만족도 조사 결과', '신규 파트너십 체결', '포트폴리오 업데이트', '웹 표준 세미나 개최', '개인정보처리방침 개정', '브랜드 캠페인 런칭', '협업 툴 도입 소식', '사내 해커톤 결과', '겨울 이벤트 안내', '성능 개선 프로젝트 공유', '신규 오피스 이전', '오픈소스 기여 활동', '디자이너 인터뷰', '연간 리포트 발간', '서비스 약관 변경 안내']
const cats: Category[] = ['공지', '뉴스', '이벤트']

const posts: Post[] = titles.map((title, i) => ({
  id: titles.length - i,
  category: cats[i % cats.length]!,
  title,
  date: `2026-12-${String(Math.max(1, 28 - i)).padStart(2, '0')}`,
  body: [
    `${title}에 대해 안내드립니다. 노스윈드 스튜디오는 늘 고객과 함께 성장하고 있습니다.`,
    '자세한 내용은 아래 문의하기를 통해 확인하실 수 있으며, 담당자가 빠르게 답변드리겠습니다.',
    '앞으로도 더 나은 웹 경험을 위해 최선을 다하겠습니다. 감사합니다.',
  ],
}))

const wait = (ms = 450) => new Promise((r) => setTimeout(r, ms))

export const mockApi = {
  async list({ q, category, page, size }: ListQuery): Promise<ListResult> {
    await wait()
    const kw = q.trim().toLowerCase()
    const filtered = posts.filter((p) => (!category || p.category === category) && p.title.toLowerCase().includes(kw))
    return { items: filtered.slice((page - 1) * size, page * size), total: filtered.length }
  },
  async get(id: number): Promise<Post> {
    await wait(300)
    const found = posts.find((p) => p.id === id)
    if (!found) throw new Error('존재하지 않는 게시글입니다.')
    return found
  },
}
