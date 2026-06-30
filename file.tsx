import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function validateAadhaar(aadhaar: string): boolean {
  const cleaned = aadhaar.replace(/\D/g, '')
  return cleaned.length === 12
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export function generateVoteId(): string {
  return 'VT' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 8).toUpperCase()
}

export function encryptVote(vote: string): string {
  return btoa(vote)
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num)
}