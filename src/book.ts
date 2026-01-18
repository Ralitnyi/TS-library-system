import type { BookId, Genre, LoanStatus } from "./types.ts";

export class Book {
  id: BookId;
  title: string;
  author: string;
  year: number;
  genre: Genre;

  private status: LoanStatus = "available";
  private borrowedBy: string | null = null;

  constructor(opts: {
    id: BookId, 
    title: string, 
    author: string, 
    year: number, 
    genre: Genre, 
    status?: LoanStatus, 
    borrowedBy?: string
  }) {
    this.id = opts.id;
    this.title = opts.title;
    this.author = opts.author;
    this.year = opts.year;
    this.genre = opts.genre;
    this.status = opts.status ?? "available";
    this.borrowedBy = opts.borrowedBy ?? null;
  }

  getStatus(): LoanStatus {
    return this.status;
  }

  markBorrowed(personName: string): void {
    if (this.borrowedBy) {
      throw new Error(`Already borrowed by ${this.borrowedBy}`);
    }
    this.borrowedBy = personName;
    this.status = "borrowed";
  }

  markReturned(): void {
    if (!this.borrowedBy) {
      throw new Error("Already available");
    }
    this.borrowedBy = null;
    this.status = "available";
  }

  getInfo(): string {
    if (this.status === "available") {
      return `${this.title} — ${this.author} (${this.year}), ${this.genre} [Available]`;
    }
    return `${this.title} — ${this.author} (${this.year}), ${this.genre} [Borrowed by ${this.borrowedBy}]`;
  }
}
