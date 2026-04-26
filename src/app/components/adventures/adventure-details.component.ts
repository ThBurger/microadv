import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import * as L from 'leaflet';
import { Adventure, adventures } from '../../adventure.data';

@Component({
  selector: 'adventure-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './adventure-details.component.html',
  styleUrls: ['./adventure-details.component.scss']
})
export class AdventureDetailsComponent implements AfterViewInit {
  @ViewChild('detailMapContainer', { static: false })
  detailMapContainer?: ElementRef<HTMLDivElement>;

  adventure: Adventure | null;
  private map?: L.Map;
  private markerGroup?: L.LayerGroup;

  constructor(route: ActivatedRoute) {
    const id = Number(route.snapshot.paramMap.get('id'));
    this.adventure = adventures.find((item) => item.id === id) ?? null;
  }

  ngAfterViewInit() {
    if (this.adventure) {
      this.initMap();
    }
  }

  private initMap() {
    if (!this.detailMapContainer || !this.adventure) {
      return;
    }

    this.map = L.map(this.detailMapContainer.nativeElement, {
      center: [this.adventure.lat, this.adventure.lng],
      zoom: 12,
      scrollWheelZoom: false,
      dragging: false,
      zoomControl: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(this.map);

    this.markerGroup = L.layerGroup().addTo(this.map);

    const marker = L.marker([this.adventure.lat, this.adventure.lng]).addTo(this.markerGroup);
    marker.bindPopup(`<strong>${this.adventure.title}</strong><br>${this.adventure.city}`).openPopup();
  }
}
