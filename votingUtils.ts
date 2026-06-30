import type { Candidate } from "../types";

export function validateAadhaar(aadhaar: string): boolean {
  // Check if it's exactly 12 digits
  const cleaned = aadhaar.replace(/\s/g, "");
  return /^\d{12}$/.test(cleaned);
}

export function generateMockCandidates(): Candidate[] {
  return [
    {
      id: "CAND-001",
      name: "Rajesh Kumar",
      party: "Bharatiya Janata Party",
      partySymbol: "🪷",
      constituency: "New Delhi",
    },
    {
      id: "CAND-002",
      name: "Priya Sharma",
      party: "Indian National Congress",
      partySymbol: "✋",
      constituency: "New Delhi",
    },
    {
      id: "CAND-003",
      name: "Amit Verma",
      party: "Aam Aadmi Party",
      partySymbol: "🧹",
      constituency: "New Delhi",
    },
    {
      id: "CAND-004",
      name: "Sunita Patel",
      party: "Bahujan Samaj Party",
      partySymbol: "🐘",
      constituency: "New Delhi",
    },
    {
      id: "CAND-005",
      name: "Mohammed Ali",
      party: "Samajwadi Party",
      partySymbol: "🚲",
      constituency: "New Delhi",
    },
  ];
}

export function encryptVote(voteData: string): string {
  // Simulated encryption - in production, use proper cryptographic methods
  return btoa(voteData);
}

export function generateVoteId(): string {
  return "VOTE-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).substring(2, 8).toUpperCase();
}

export function checkVotingEligibility(age: number, hasVoted: boolean): { eligible: boolean; reason?: string } {
  if (age < 18) {
    return { eligible: false, reason: "Age must be 18 or above" };
  }
  if (hasVoted) {
    return { eligible: false, reason: "Already voted" };
  }
  return { eligible: true };
}