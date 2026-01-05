import { Injectable } from '@angular/core';

export interface Country {
  name: string;
  code: string;
  phoneCode: string;
  flag: string;
}

export interface City {
  name: string;
  country: string;
  lat: number;
  lng: number;
}

@Injectable({
  providedIn: 'root'
})
export class GeoService {
  private countries: Country[] = [
    { name: 'France', code: 'FR', phoneCode: '+33', flag: '🇫🇷' },
    { name: 'Belgique', code: 'BE', phoneCode: '+32', flag: '🇧🇪' },
    { name: 'Suisse', code: 'CH', phoneCode: '+41', flag: '🇨🇭' },
    { name: 'Canada', code: 'CA', phoneCode: '+1', flag: '🇨🇦' },
    { name: 'Maroc', code: 'MA', phoneCode: '+212', flag: '🇲🇦' },
    { name: 'Algérie', code: 'DZ', phoneCode: '+213', flag: '🇩🇿' },
    { name: 'Tunisie', code: 'TN', phoneCode: '+216', flag: '🇹🇳' },
    { name: 'Sénégal', code: 'SN', phoneCode: '+221', flag: '🇸🇳' },
    { name: 'Côte d\'Ivoire', code: 'CI', phoneCode: '+225', flag: '🇨🇮' },
    { name: 'Cameroun', code: 'CM', phoneCode: '+237', flag: '🇨🇲' },
    { name: 'Gabon', code: 'GA', phoneCode: '+241', flag: '🇬🇦' },
    { name: 'République démocratique du Congo', code: 'CD', phoneCode: '+243', flag: '🇨🇩' },
    { name: 'République du Congo', code: 'CG', phoneCode: '+242', flag: '🇨🇬' },
    { name: 'Burkina Faso', code: 'BF', phoneCode: '+226', flag: '🇧🇫' },
    { name: 'Mali', code: 'ML', phoneCode: '+223', flag: '🇲🇱' },
    { name: 'Niger', code: 'NE', phoneCode: '+227', flag: '🇳🇪' },
    { name: 'Tchad', code: 'TD', phoneCode: '+235', flag: '🇹🇩' },
    { name: 'Guinée', code: 'GN', phoneCode: '+224', flag: '🇬🇳' },
    { name: 'Togo', code: 'TG', phoneCode: '+228', flag: '🇹🇬' },
    { name: 'Bénin', code: 'BJ', phoneCode: '+229', flag: '🇧🇯' },
    { name: 'Madagascar', code: 'MG', phoneCode: '+261', flag: '🇲🇬' },
    { name: 'Maurice', code: 'MU', phoneCode: '+230', flag: '🇲🇺' },
    { name: 'Réunion', code: 'RE', phoneCode: '+262', flag: '🇷🇪' },
    { name: 'Haïti', code: 'HT', phoneCode: '+509', flag: '🇭🇹' },
    { name: 'États-Unis', code: 'US', phoneCode: '+1', flag: '🇺🇸' },
    { name: 'Royaume-Uni', code: 'GB', phoneCode: '+44', flag: '🇬🇧' },
    { name: 'Allemagne', code: 'DE', phoneCode: '+49', flag: '🇩🇪' },
    { name: 'Espagne', code: 'ES', phoneCode: '+34', flag: '🇪🇸' },
    { name: 'Italie', code: 'IT', phoneCode: '+39', flag: '🇮🇹' },
    { name: 'Portugal', code: 'PT', phoneCode: '+351', flag: '🇵🇹' }
  ];

  private cities: City[] = [
    // France
    { name: 'Paris', country: 'France', lat: 48.8566, lng: 2.3522 },
    { name: 'Marseille', country: 'France', lat: 43.2965, lng: 5.3698 },
    { name: 'Lyon', country: 'France', lat: 45.7640, lng: 4.8357 },
    { name: 'Toulouse', country: 'France', lat: 43.6045, lng: 1.4442 },
    { name: 'Nice', country: 'France', lat: 43.7102, lng: 7.2620 },
    { name: 'Nantes', country: 'France', lat: 47.2184, lng: -1.5536 },
    { name: 'Strasbourg', country: 'France', lat: 48.5734, lng: 7.7521 },
    { name: 'Montpellier', country: 'France', lat: 43.6108, lng: 3.8767 },
    { name: 'Bordeaux', country: 'France', lat: 44.8378, lng: -0.5792 },
    { name: 'Lille', country: 'France', lat: 50.6292, lng: 3.0573 },

    // Belgique
    { name: 'Bruxelles', country: 'Belgique', lat: 50.8503, lng: 4.3517 },
    { name: 'Anvers', country: 'Belgique', lat: 51.2194, lng: 4.4025 },
    { name: 'Liège', country: 'Belgique', lat: 50.6326, lng: 5.5797 },
    { name: 'Charleroi', country: 'Belgique', lat: 50.4108, lng: 4.4446 },

    // Suisse
    { name: 'Genève', country: 'Suisse', lat: 46.2044, lng: 6.1432 },
    { name: 'Zurich', country: 'Suisse', lat: 47.3769, lng: 8.5417 },
    { name: 'Lausanne', country: 'Suisse', lat: 46.5197, lng: 6.6323 },
    { name: 'Berne', country: 'Suisse', lat: 46.9481, lng: 7.4474 },

    // Afrique francophone
    { name: 'Dakar', country: 'Sénégal', lat: 14.6928, lng: -17.4467 },
    { name: 'Abidjan', country: 'Côte d\'Ivoire', lat: 5.3600, lng: -4.0083 },
    { name: 'Yaoundé', country: 'Cameroun', lat: 3.8480, lng: 11.5021 },
    { name: 'Libreville', country: 'Gabon', lat: 0.4162, lng: 9.4673 },
    { name: 'Kinshasa', country: 'République démocratique du Congo', lat: -4.4419, lng: 15.2663 },
    { name: 'Brazzaville', country: 'République du Congo', lat: -4.2634, lng: 15.2429 },
    { name: 'Ouagadougou', country: 'Burkina Faso', lat: 12.3714, lng: -1.5197 },
    { name: 'Bamako', country: 'Mali', lat: 12.6392, lng: -8.0029 },
    { name: 'Niamey', country: 'Niger', lat: 13.5116, lng: 2.1254 },
    { name: 'N\'Djamena', country: 'Tchad', lat: 12.1348, lng: 15.0557 },
    { name: 'Conakry', country: 'Guinée', lat: 9.6412, lng: -13.5784 },
    { name: 'Lomé', country: 'Togo', lat: 6.1725, lng: 1.2314 },
    { name: 'Cotonou', country: 'Bénin', lat: 6.3703, lng: 2.3912 },
    { name: 'Antananarivo', country: 'Madagascar', lat: -18.8792, lng: 47.5079 },
    { name: 'Port-Louis', country: 'Maurice', lat: -20.1609, lng: 57.5012 },
    { name: 'Saint-Denis', country: 'Réunion', lat: -20.8823, lng: 55.4504 },
    { name: 'Casablanca', country: 'Maroc', lat: 33.5731, lng: -7.5898 },
    { name: 'Rabat', country: 'Maroc', lat: 34.0209, lng: -6.8416 },
    { name: 'Alger', country: 'Algérie', lat: 36.7538, lng: 3.0588 },
    { name: 'Tunis', country: 'Tunisie', lat: 36.8065, lng: 10.1815 },

    // Caraïbes
    { name: 'Port-au-Prince', country: 'Haïti', lat: 18.5944, lng: -72.3074 },

    // Amériques
    { name: 'Montréal', country: 'Canada', lat: 45.5017, lng: -73.5673 },
    { name: 'Toronto', country: 'Canada', lat: 43.6532, lng: -79.3832 },
    { name: 'New York', country: 'États-Unis', lat: 40.7128, lng: -74.0060 },
    { name: 'Los Angeles', country: 'États-Unis', lat: 34.0522, lng: -118.2437 },

    // Europe
    { name: 'Londres', country: 'Royaume-Uni', lat: 51.5074, lng: -0.1278 },
    { name: 'Berlin', country: 'Allemagne', lat: 52.5200, lng: 13.4050 },
    { name: 'Madrid', country: 'Espagne', lat: 40.4168, lng: -3.7038 },
    { name: 'Rome', country: 'Italie', lat: 41.9028, lng: 12.4964 },
    { name: 'Lisbonne', country: 'Portugal', lat: 38.7223, lng: -9.1393 }
  ];

  getCountries(): Country[] {
    return this.countries;
  }

  getCountryByName(name: string): Country | undefined {
    return this.countries.find(country =>
      country.name.toLowerCase() === name.toLowerCase()
    );
  }

  getCountryByCode(code: string): Country | undefined {
    return this.countries.find(country =>
      country.code.toLowerCase() === code.toLowerCase()
    );
  }

  searchCountries(query: string): Country[] {
    if (!query) return this.countries;
    const lowerQuery = query.toLowerCase();
    return this.countries.filter(country =>
      country.name.toLowerCase().includes(lowerQuery) ||
      country.code.toLowerCase().includes(lowerQuery)
    );
  }

  getCities(): City[] {
    return this.cities;
  }

  getCitiesByCountry(countryName: string): City[] {
    return this.cities.filter(city =>
      city.country.toLowerCase() === countryName.toLowerCase()
    );
  }

  searchCities(query: string, countryFilter?: string): City[] {
    let cities = this.cities;
    if (countryFilter) {
      cities = this.getCitiesByCountry(countryFilter);
    }

    if (!query) return cities;
    const lowerQuery = query.toLowerCase();
    return cities.filter(city =>
      city.name.toLowerCase().includes(lowerQuery)
    );
  }

  getPhoneCodeByCountry(countryName: string): string {
    const country = this.getCountryByName(countryName);
    return country ? country.phoneCode : '';
  }
}