export type CaseStudy = {
  bookTitle: string;
  authorName: string;
  listTitle: string;
  evidenceImage: string;
  verifiedVotes?: number;
  verifiedPosition?: number;
  capturedAt: string;
};

// Add only placements with genuine, dated evidence supplied by BookClimb.
export const caseStudies: CaseStudy[] = [];