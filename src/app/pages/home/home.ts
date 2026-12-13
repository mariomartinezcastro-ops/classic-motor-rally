import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import vehiclesData from '../../data/vehicles.json';
import { Vehicle } from '../../data/vehicle.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  readonly featuredVehicles: Vehicle[] = (vehiclesData as Vehicle[]).filter(
    (car) => car.featured
  );
}