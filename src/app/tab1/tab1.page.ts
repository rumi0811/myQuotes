import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  heart,
  heartOutline,
  chatboxEllipsesOutline,
  refreshOutline,
} from 'ionicons/icons';
import { FavoritesService, Quote } from '../services/favorites.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonButton, IonIcon],
})
export class Tab1Page implements OnInit {
  showWelcomeMessage: boolean = true;
  currentQuotes: Quote[] = [];
  isLoading: boolean = false;

  constructor(private favoritesService: FavoritesService) {
    addIcons({
      refreshOutline,
      heart,
      heartOutline,
      chatboxEllipsesOutline: chatboxEllipsesOutline,
    });
  }

  ngOnInit() {
    console.log('Tab1 Page initialized');

    // Listen to favorites changes
    this.favoritesService.favorites$.subscribe((favorites) => {
      // Update heart status for current quotes
      this.currentQuotes.forEach((quote) => {
        quote.isFavorite = favorites.some((fav) => fav.id === quote.id);
      });
    });
  }

  private mockQuotes: string[] = [
    'Jangan takut mengambil risiko, karena dalam setiap kegagalan terdapat pelajaran berharga.',
    'Kesuksesan bukan hanya tentang apa yang kamu capai, tetapi juga tentang apa yang kamu inspirasikan kepada orang lain.',
    'Hidup adalah 10% apa yang terjadi padamu dan 90% bagaimana kamu meresponsnya.',
    'Mimpi tidak akan menjadi kenyataan jika kamu hanya bermimpi. Bertindaklah!',
    'Kegagalan adalah kesempatan untuk memulai lagi dengan lebih cerdas.',
    'Jangan menunggu momen yang tepat. Ciptakan momen itu sendiri.',
    'Perubahan dimulai dari dalam diri, bukan dari lingkungan sekitar.',
    'Setiap hari adalah kesempatan baru untuk menjadi versi terbaik dari dirimu.',
    'Kebahagiaan tidak datang dari apa yang kamu miliki, tapi dari siapa kamu.',
    'Berhenti membandingkan diri dengan orang lain. Fokuslah pada progress dirimu sendiri.',
    'Jatuh tujuh kali, bangkit delapan kali.',
    'Kesabaran adalah kunci dari semua pintu kesuksesan.',
    'Masa depan milik mereka yang percaya pada keindahan mimpi mereka.',
    'Tidak ada yang mustahil jika kamu benar-benar percaya dan berusaha.',
    'Jadilah alasan seseorang tersenyum hari ini.',
  ];

  private authors: string[] = [
    'Unknown',
    'Albert Einstein',
    'Maya Angelou',
    'Steve Jobs',
    'Winston Churchill',
    'Mahatma Gandhi',
    'Nelson Mandela',
    'Oprah Winfrey',
    'Walt Disney',
    'Theodore Roosevelt',
  ];

  // Update getRandomQuote() method di tab1.page.ts

  // Update getRandomQuote() method dengan translation

  async getRandomQuote() {
    this.showWelcomeMessage = false;
    this.isLoading = true;

    try {
      // Fetch from adviceslip.com API
      const response = await fetch('https://api.adviceslip.com/advice');

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Translate to Indonesian using MyMemory API (free)
      const translatedText = await this.translateToIndonesian(data.slip.advice);

      const quote: Quote = {
        id: data.slip.id.toString(),
        content: translatedText || data.slip.advice, // Fallback to original if translation fails
        author: '', // Remove author
        isFavorite: false,
        dateAdded: new Date(),
      };

      // Check if already favorited
      quote.isFavorite = this.favoritesService.isFavorited(quote.id);

      // Add to current quotes array
      this.currentQuotes.push(quote);

      console.log('New translated advice:', quote);
    } catch (error) {
      console.error('Error fetching advice from API:', error);

      // Fallback to mock quote if API fails
      const mockQuote: Quote = {
        id: this.generateId(),
        content:
          'API sedang bermasalah. Jangan menyerah pada tantangan hari ini!',
        author: '',
        isFavorite: false,
        dateAdded: new Date(),
      };

      mockQuote.isFavorite = this.favoritesService.isFavorited(mockQuote.id);
      this.currentQuotes.push(mockQuote);
    } finally {
      this.isLoading = false;
    }
  }

  // Translation method using MyMemory API (free)
  async translateToIndonesian(text: string): Promise<string> {
    try {
      const encodedText = encodeURIComponent(text);
      const translateUrl = `https://api.mymemory.translated.net/get?q=${encodedText}&langpair=en|id`;

      const response = await fetch(translateUrl);

      if (!response.ok) {
        throw new Error(`Translation API error: ${response.status}`);
      }

      const data = await response.json();

      // MyMemory returns: {"responseData":{"translatedText":"..."}}
      if (data.responseData && data.responseData.translatedText) {
        console.log(
          'Translation successful:',
          data.responseData.translatedText
        );
        return data.responseData.translatedText;
      } else {
        throw new Error('No translation data received');
      }
    } catch (error) {
      console.error('Translation failed:', error);
      return ''; // Return empty string to use original text
    }
  }

  toggleFavorite(quote: Quote) {
    this.favoritesService.toggleFavorite(quote);
  }

  // Helper function to generate unique ID
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Optional: Clear all quotes
  clearAllQuotes() {
    this.currentQuotes = [];
    this.showWelcomeMessage = true;
  }

  // Tambah method baru
  refreshQuotes() {
    // Clear all current quotes
    this.currentQuotes = [];

    // Reset to welcome state
    this.showWelcomeMessage = true;

    console.log('Quotes refreshed - ready for new quotes');
  }
}
