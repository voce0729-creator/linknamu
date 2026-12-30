// 페이지에 표시할 내용은 이 파일에서 수정합니다.

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 키. 바꾸면 집계가 새로 시작됩니다. */
  id: string;
  title: string;
  description?: string;
  url: string;
};

export const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/KakaoTalk_20261229_181445193.jpg",
};

export const links: LinkItem[] = [
  {
    id: "blog",
    title: "블로그",
    description: "글을 기록하는 공간",
    url: "https://example.com/blog",
  },
  {
    id: "instagram",
    title: "Instagram",
    description: "일상과 작업 사진",
    url: "https://www.instagram.com/",
  },
  {
    id: "github",
    title: "GitHub",
    description: "프로젝트와 코드",
    url: "https://github.com/",
  },
  {
    id: "youtube",
    title: "YouTube",
    description: "영상 채널",
    url: "https://www.youtube.com/",
  },
];
