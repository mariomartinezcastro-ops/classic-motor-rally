import { Injectable, signal } from '@angular/core';
import vehiclesData from './vehicles.json';
import { Vehicle } from './vehicle.model';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private readonly storageKey = 'classic_motor_vehicles';

  readonly vehicles = signal<Vehicle[]>(this.loadInitialVehicles());

  private loadInitialVehicles(): Vehicle[] {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      return JSON.parse(saved) as Vehicle[];
    }
    return vehiclesData as Vehicle[];
  }

  addVehicle(newCar: Omit<Vehicle, 'id' | 'dorsal' | 'featured'>): void {
    const current = this.vehicles();
    const nextId = current.length + 1;
    const nextDorsal = String(nextId + 10).padStart(2, '0');

    const created: Vehicle = {
      ...newCar,
      id: nextId,
      dorsal: nextDorsal,
      featured: false
    };

    const updated = [created, ...current];
    this.vehicles.set(updated);
    localStorage.setItem(this.storageKey, JSON.stringify(updated));
  }

  removeVehicle(id: number): void {
    const updated = this.vehicles().filter((car) => car.id !== id);
    this.vehicles.set(updated);
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(updated));
    } catch {
      
    }
  }
}