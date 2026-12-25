export class WishlistError extends Error {
  public readonly statusCode?: number;

  constructor(message: string, statusCode?: number) {
    super(message);
    this.name = 'WishlistError';
    this.statusCode = statusCode;
  }
}
