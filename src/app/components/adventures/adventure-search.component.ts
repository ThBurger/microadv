import {
  AfterViewInit,
  Component,
  ElementRef,
  ViewChild,
  computed,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import * as L from 'leaflet';
import { Adventure, AdventureType, adventures } from '../../adventure.data';

type AdventureFilterType = 'any' | AdventureType;

@Component({
  selector: 'adventure-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './adventure-search.component.html',
  styleUrls: ['./adventure-search.component.scss']
})


export class AdventureSearchComponent implements AfterViewInit {
  @ViewChild('mapContainer', { static: true })
  mapContainer!: ElementRef<HTMLDivElement>;

  city = signal('');
  duration = signal<'any' | 'short' | 'medium' | 'long'>('any');
  price = signal<'any' | 'budget' | 'standard' | 'premium'>('any');
  type = signal<AdventureFilterType>('any');

  types = ['any', 'hike', 'sightseeing', 'sport', 'spots'] as const;

  map!: L.Map;
  markerGroup!: L.LayerGroup;

  adventureList = adventures;

  ngAfterViewInit() {
    this.initMap();
    this.updateMapMarkers(this.filteredAdventures());
  }

  private initMap() {
    this.map = L.map(this.mapContainer.nativeElement, {
      center: [51.1657, 10.4515],
      zoom: 6,
      minZoom: 5
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(this.map);

    this.markerGroup = L.layerGroup().addTo(this.map);
  }

  private updateMapMarkers(adventures: Adventure[]) {
    this.markerGroup.clearLayers();

    const bounds = L.latLngBounds([]);

    adventures.forEach((adventure) => {
      const marker = L.marker([adventure.lat, adventure.lng]).bindPopup(`
        <strong>${adventure.title}</strong><br />
        ${adventure.city} • ${adventure.type}<br />
        ${adventure.duration}, ${adventure.price}
      `);
      marker.addTo(this.markerGroup);
      console.log(`Added marker for ${adventure.title} at (${adventure.lat}, ${adventure.lng})`);
      bounds.extend(marker.getLatLng());
    });

    if (adventures.length) {
      this.map.fitBounds(bounds, { padding: [40, 40] });
    }
  }

  filteredAdventures = computed(() => {
    return this.adventureList.filter((adventure) => {
      const matchesCity = !this.city().trim() || adventure.city.toLowerCase().includes(this.city().trim().toLowerCase());
      const matchesDuration = this.duration() === 'any' || adventure.duration === this.duration();
      const matchesPrice = this.price() === 'any' || adventure.price === this.price();
      const matchesType = this.type() === 'any' || adventure.type === this.type();
      return matchesCity && matchesDuration && matchesPrice && matchesType;
    });
  });
}
