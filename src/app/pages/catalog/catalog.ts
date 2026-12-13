import { Component, computed, signal } from '@angular/core';
import vehiclesData from '../../data/vehicles.json';
import { Vehicle } from '../../data/vehicle.model';

@Component({
  imports: [],
  selector: 'app-catalog',
  standalone: true,
  styleUrl: './catalog.scss',
  templateUrl: './catalog.html',
})
export class Catalog {
  //Signal con los datos cargados del JSON local
  readonly vehicles = signal<Vehicle[]>(vehiclesData as Vehicle[]);

  //Signals de estado para los filtros en tiempo real
  readonly searchQuery = signal<string>('');
  readonly selectedCategory = signal<string>('Todas');

  //Signal para mostrar la ficha técnica detallada de un vehículo
  readonly selectedVehicle = signal<Vehicle | null>(null);

  readonly categories = ['Todas', 'Sport Clásico', 'Gran Turismo', 'Turismo Histórico', 'Rally Grupo B'];

  //Signal computado: se recalcula solo cuando cambian searchQuery o selectedCategory
  readonly filteredVehicles = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const category = this.selectedCategory();

    return this.vehicles().filter((car) => {
      const matchesCategory = category === 'Todas' || car.category === category;
      const matchesQuery =
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query) ||
        car.dorsal.includes(query) ||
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

  openDetails(vehicle: Vehicle): void {
    this.selectedVehicle.set(vehicle);
  }

  closeDetails(): void {
    this.selectedVehicle.set(null);
  }
}
