import { Component, computed, inject, signal } from '@angular/core';
import { Vehicle } from '../../data/vehicle.model';
import { VehicleService } from '../../data/vehicle.service';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss'
})
export class Catalog {
  private readonly vehicleService = inject(VehicleService);

  readonly vehicles = this.vehicleService.vehicles;
  readonly searchQuery = signal<string>('');
  readonly selectedCategory = signal<string>('Todas');
  readonly selectedVehicle = signal<Vehicle | null>(null);

  readonly categories = ['Todas', 'Sport Clásico', 'Gran Turismo', 'Turismo Histórico', 'Rally Grupo B'];

  readonly filteredVehicles = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const category = this.selectedCategory();

    return this.vehicles().filter((car) => {
      const matchesCategory = category === 'Todas' || car.category === category;
      const matchesQuery =
        !query ||
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query) ||
        car.dorsal.toLowerCase().includes(query) ||
        car.year.toString().includes(query);

      return matchesCategory && matchesQuery;
    });
  });

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  openDetails(car: Vehicle): void {
    this.selectedVehicle.set(car);
  }

  closeDetails(): void {
    this.selectedVehicle.set(null);
  }

  deleteVehicle(id: number): void {
    this.vehicleService.removeVehicle(id);
    if (this.selectedVehicle()?.id === id) {
      this.closeDetails();
    }
  }
}