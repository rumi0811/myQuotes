// src/app/tab2/tab2.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { heart, heartOutline } from 'ionicons/icons';
import { FavoritesService, Quote } from '../services/favorites.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonButton, IonIcon],
})
export class Tab2Page implements OnInit {
  favoriteQuotes: Quote[] = [];

  constructor(private favoritesService: FavoritesService) {
    // Add icons
    addIcons({
      heart,
      heartOutline,
    });
  }

  ngOnInit() {
    console.log('Tab2 Favorites page initialized');

    // Subscribe to favorites changes
    this.favoritesService.favorites$.subscribe((favorites) => {
      this.favoriteQuotes = favorites;
    });
  }

  // Load dummy favorites for testing
  loadDummyFavorites() {
    this.favoriteQuotes = [
      {
        id: '1',
        content:
          'Jangan takut mengambil risiko, karena dalam setiap kegagalan terdapat pelajaran berharga.',
        author: 'Unknown',
        isFavorite: true,
        dateAdded: new Date(),
      },
      {
        id: '2',
        content:
          'Kesuksesan bukan hanya tentang apa yang kamu capai, tetapi juga tentang apa yang kamu inspirasikan kepada orang lain.',
        author: 'Unknown',
        isFavorite: true,
        dateAdded: new Date(),
      },
    ];
  }

  removeFavorite(quote: Quote) {
    this.favoritesService.removeFromFavorites(quote.id);
  }

  // Optional: Clear all favorites
  clearAllFavorites() {
    this.favoriteQuotes = [];
    console.log('All favorites cleared');
  }
}
