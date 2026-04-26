import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Adventure } from '../../models/adventure.model';
import { AdventureService } from '../../services/adventure.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'adventure-generator',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './adventure-generator.component.html',
  styleUrls: ['./adventure-generator.component.scss']
})
export class AdventureGeneratorComponent {
  private adventureService = inject(AdventureService);
  private authService = inject(AuthService);

  adventures = signal<Adventure[]>([]);
  loading = signal(false);
  message = signal('');

  private randomCoordinate(center: number, spread = 0.5) {
    return center + (Math.random() - 0.5) * spread;
  }

  private async generateSample(): Promise<Partial<Adventure>> {
    const idSeed = Math.random().toString(36).slice(2, 8);
    const lat = this.randomCoordinate(51.1657, 4);
    const lng = this.randomCoordinate(10.4515, 6);
    return {
      title: `Micro Adventure ${idSeed}`,
      description: `A quick surprise adventure near (${lat.toFixed(3)}, ${lng.toFixed(3)})`,
      latitude: Number(lat.toFixed(6)),
      longitude: Number(lng.toFixed(6)),
      duration_minutes: Math.floor(Math.random() * 180) + 20,
      best_time: 'Anytime',
      mood: 'Curious',
      creator_id: await this.authService.checkUser().then(user => user?.id),
    };
  }

  async createAdventure() {
    try {
      this.loading.set(true);
      this.message.set('Creating adventure...');
      const sample = await this.generateSample();
      const created = await this.adventureService.create(sample);
      this.adventures.update((a) => [created as Adventure, ...a]);
      this.message.set('Adventure created.');
    } catch (err: any) {
      console.error(err);
      this.message.set(err?.message || 'Failed to create adventure');
    } finally {
      this.loading.set(false);
      setTimeout(() => this.message.set(''), 3000);
    }
  }

  async loadAdventures() {
    try {
      this.loading.set(true);
      this.message.set('Loading adventures...');
      const list = await this.adventureService.getAll();
      this.adventures.set(list || []);
      this.message.set(`Loaded ${list?.length ?? 0} adventures.`);
    } catch (err: any) {
      console.error(err);
      this.message.set(err?.message || 'Failed to load adventures');
    } finally {
      this.loading.set(false);
      setTimeout(() => this.message.set(''), 3000);
    }
  }
}
