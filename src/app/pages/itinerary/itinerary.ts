import { Component } from '@angular/core';

interface ScheduleItem {
  time: string;
  stage: string;
  title: string;
  location: string;
  description: string;
}

@Component({
  selector: 'app-itinerary',
  standalone: true,
  imports: [],
  templateUrl: './itinerary.html',
  styleUrl: './itinerary.scss'
})
export class Itinerary {
  readonly schedule: ScheduleItem[] = [
    {
      time: '08:00',
      stage: 'Verificaciones',
      title: 'Apertura de Parque Cerrado y Entrega de Dorsales',
      location: 'El Pardo, Madrid',
      description: 'Recepción de equipos, verificación técnica de época y entrega de roadbooks oficiales.'
    },
    {
      time: '09:30',
      stage: 'Etapa I · 68 km',
      title: 'Tramo de Regularidad Sierra Oeste',
      location: 'El Pardo – Puerto de Galapagar – El Escorial',
      description: 'Ascenso técnico con medias imposibles de superar y controles secretos de paso.'
    },
    {
      time: '11:45',
      stage: 'Reagrupamiento',
      title: 'Exposición Estática y Avituallamiento',
      location: 'Lonja del Monasterio de San Lorenzo de El Escorial',
      description: 'Exhibición abierta al público de los vehículos históricos y descanso para pilotos.'
    },
    {
      time: '13:00',
      stage: 'Etapa II · 84 km',
      title: 'Tramo Cronometrado Puerto de la Cruz Verde',
      location: 'El Escorial – Cruz Verde – Robledo de Chavela',
      description: 'Recorrido mítico de montaña con navegación clásica por viñetas y referencias métricas.'
    },
    {
      time: '15:00',
      stage: 'Clausura',
      title: 'Llegada a Meta, Almuerzo de Gala y Entrega de Trofeos',
      location: 'Finca Histórica Las Jarillas',
      description: 'Clasificación final de regularidad, trofeo al mejor estado de conservación y clausura.'
    }
  ];
}