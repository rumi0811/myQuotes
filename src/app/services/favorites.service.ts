// src/app/services/favorites.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Quote {
  id: string;
  content: string;
  author: string;
  isFavorite: boolean;
  dateAdded?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  
  private favoritesSubject = new BehaviorSubject<Quote[]>([]);
  public favorites$ = this.favoritesSubject.asObservable();

  constructor() {
    console.log('FavoritesService initialized');
  }

  // Get current favorites
  getFavorites(): Quote[] {
    return this.favoritesSubject.value;
  }

  // Add to favorites
  addToFavorites(quote: Quote) {
    const currentFavorites = this.getFavorites();
    
    // Check if already exists
    const exists = currentFavorites.find(fav => fav.id === quote.id);
    if (exists) {
      console.log('Quote already in favorites');
      return;
    }

    // Add to favorites
    quote.isFavorite = true;
    quote.dateAdded = new Date();
    
    const updatedFavorites = [...currentFavorites, quote];
    this.favoritesSubject.next(updatedFavorites);
    
    console.log('Added to favorites:', quote.content);
  }

  // Remove from favorites
  removeFromFavorites(quoteId: string) {
    const currentFavorites = this.getFavorites();
    const updatedFavorites = currentFavorites.filter(fav => fav.id !== quoteId);
    
    this.favoritesSubject.next(updatedFavorites);
    console.log('Removed from favorites:', quoteId);
  }

  // Check if quote is favorited
  isFavorited(quoteId: string): boolean {
    const favorites = this.getFavorites();
    return favorites.some(fav => fav.id === quoteId);
  }

  // Toggle favorite status
  toggleFavorite(quote: Quote) {
    if (quote.isFavorite) {
      this.removeFromFavorites(quote.id);
      quote.isFavorite = false;
    } else {
      this.addToFavorites(quote);
      quote.isFavorite = true;
    }
  }

  // Clear all favorites
  clearAllFavorites() {
    this.favoritesSubject.next([]);
    console.log('All favorites cleared');
  }
}