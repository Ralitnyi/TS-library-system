import { Book } from "./book.ts";
import type { BookId } from "./types.ts";

export class Library {
  private items: Map<BookId, Book> = new Map<BookId, Book>();

  add(item: Book): void {
    if (this.items.get(item.id)) {
      throw new Error("Item already exists");
    }
    this.items.set(item.id, item);
  }

  remove(id: BookId): void {
    const book = this.getBookOrThrow(id);
    if (book.getStatus() === "borrowed") {
      throw new Error("Cannot remove borrowed item");
    }
    this.items.delete(id);
  }

  listAll(): Book[] {
    return Array.from(this.items.values());
  }

  listAvailable(): Book[] {
    return Array.from(this.items.values()).filter(b => b.getStatus() === "available");
  }

  borrow(bookId: BookId, personName: string): void {
    this.getBookOrThrow(bookId).markBorrowed(personName);
  }

  return(bookId: BookId): void {
    this.getBookOrThrow(bookId).markReturned();
  }

  getBookOrThrow(id: BookId): Book {
    const book: Book | undefined = this.items.get(id);
    if (!book) {
      throw new Error("Book not found");
    }
    return book;
  }
}
