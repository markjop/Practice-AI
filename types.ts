
export interface ReviewFinding {
  line?: number;
  issue: string;
  suggestion: string;
}

export interface ReviewResult {
  bugs: ReviewFinding[];
  performance: ReviewFinding[];
  style: ReviewFinding[];
  suggestions: ReviewFinding[];
}
