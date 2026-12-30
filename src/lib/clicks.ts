/** clicks 컬렉션의 문서. _id는 링크의 id입니다. */
export type ClickDoc = { _id: string; count: number; updatedAt: Date };

/** 링크 id별 클릭 수 */
export type ClickCounts = Record<string, number>;
