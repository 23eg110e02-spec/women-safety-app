export interface VoterInfo {
  id: string;
  name: string;
  aadhaar: string;
  age: number;
  constituency: string;
  hasVoted: boolean;
  isEligible: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  party: string;
  partySymbol: string;
  constituency: string;
}

export interface Vote {
  id: string;
  voterId: string;
  candidateId: string;
  timestamp: Date;
  encrypted: boolean;
}

export interface Election {
  id: string;
  name: string;
  type: 'lok-sabha' | 'vidhan-sabha' | 'local';
  startDate: Date;
  endDate: Date;
  constituencies: string[];
  status: 'upcoming' | 'active' | 'completed';
}

export interface ConstituencyResult {
  constituencyName: string;
  candidates: {
    candidateId: string;
    votes: number;
    leading: boolean;
  }[];
  totalVotes: number;
  turnout: number;
}