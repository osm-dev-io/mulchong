import type { stores } from './content';

type Branch = Extract<(typeof stores)[number], { place: string }>['name'];

// 네이버 지도에서 확인한 매장별 플레이스 ID. 리뷰 탭으로 연결한다.
const places: Record<Branch, string> = {
  '천안 본점': '17272058',
  만석공원점: '1356464714',
  군포점: '1361087150',
  융건릉점: '2009695983',
  남양주점: '1006858465',
};

export const reviewUrl = (branch: Branch) =>
  'https://map.naver.com/p/entry/place/' + places[branch] + '?placePath=%2Freview';

interface Review {
  branch: Branch;
  visited: string;
  rating: 1 | 2 | 3 | 4 | 5;
  excerpt: string;
}

// 2026-12-20 네이버 플레이스 방문자 리뷰 확인. 날짜는 영수증 또는 결제 내역의 방문일.
export const reviews: Review[] = [
  {
    branch: '천안 본점',
    visited: '2026-12-05',
    rating: 5,
    excerpt: '이 국물 먹고 싶어서 또 왔어요! 비오는 날 최고!! 진짜 시원해요 김치도 요물임',
  },
  {
    branch: '군포점',
    visited: '2026-11-22',
    rating: 5,
    excerpt:
      '국물이 정말 시원하고 칼국수 면도 부드럽고 끓일수록 진해지네요. 이 추운 날 몸이 싹 풀리는 맛이었습니다',
  },
  {
    branch: '만석공원점',
    visited: '2026-12-02',
    rating: 5,
    excerpt: '바지락, 홍합, 동죽이 어찌나 많던지 면 넣기도 전에 조개껍데기가 한 그릇 쌓였어요ㅋㅋ',
  },
  {
    branch: '융건릉점',
    visited: '2026-12-11',
    rating: 5,
    excerpt:
      '파전에 해물도 푸짐하게 들어 있고, 겉절이까지 맛있어서 아주 만족스러운 한 끼였어요. 또 올거예요!!!👍🤤',
  },
  {
    branch: '남양주점',
    visited: '2026-10-18',
    rating: 5,
    excerpt:
      '처음 방문인데 오징어순대 넘나맛있고 칼국수도 푸짐하고 맛있고 최고였어요! 단골될거같아용~♡♡♡',
  },
  {
    branch: '천안 본점',
    visited: '2026-11-06',
    rating: 5,
    excerpt: '수육꼭드세요!!!!!제발 드세요 완전맛있어요❤️ 다음에도 꼭 수육이랑 먹을꺼에용ㅎ',
  },
  {
    branch: '천안 본점',
    visited: '2026-09-14',
    rating: 5,
    excerpt:
      '동죽,바지락,홍합이 가득 들어있고 국물이 진짜 시원해요!!! 조개는 쫄깃하고 달큰하니 아주 맛있더라고요👍',
  },
  {
    branch: '만석공원점',
    visited: '2026-12-05',
    rating: 5,
    excerpt: '물총칼국수 지이인짜 맛있어요. 특히 면이 쫄깃하고 퍼지지 않아서 좋습니다.',
  },
  {
    branch: '융건릉점',
    visited: '2026-11-26',
    rating: 5,
    excerpt:
      '아이랑 와서 항상 맛있게 먹고 가는 곳이에요 공원에서 킥보드 타고 신나게 놀다가 밥먹고 가면 짱',
  },
  {
    branch: '천안 본점',
    visited: '2026-08-08',
    rating: 5,
    excerpt: '같이 주문한 오징어순대도 속이 꽉 차 있고 계란물 입혀서 노릇하게 구워 나와서 고소합니다.',
  },
  {
    branch: '군포점',
    visited: '2026-08-30',
    rating: 5,
    excerpt: '근처 공영주차장에 주차공간이 널널합니다. 매장이 넓어서 유모차 끌고오기도 좋았습니다.',
  },
  {
    branch: '남양주점',
    visited: '2026-09-20',
    rating: 5,
    excerpt: '파전도 칼국수와 잘 어울려서 같이 주문하길 잘했다 싶었습니다.',
  },
  {
    branch: '천안 본점',
    visited: '2026-08-30',
    rating: 5,
    excerpt:
      '국물이 너무 맛있는데 땡초 조금 넣고 다대기 넣은다음 후추를 꼭 넣어드세요. 후추넣은 국물이 킥입니다!',
  },
  {
    branch: '천안 본점',
    visited: '2026-11-08',
    rating: 5,
    excerpt:
      '오징어순대도 추가했는데 아이들이 다 잘먹었어요! 국물도 맛있습니다 ㅎㅎㅎ 맛있게 잘먹었어요',
  },
];
