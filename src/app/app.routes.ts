import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Catalog } from './pages/catalog/catalog';
import { Itinerary } from './pages/itinerary/itinerary';
import { Registration } from './pages/registration/registration';
import { StyleGuide } from './pages/style-guide/style-guide';

export const routes: Routes = [
    { path: '', component: Home, title: 'Inicio | Classic Motor Rally' },
  { path: 'catalogo', component: Catalog, title: 'Catálogo de Vehículos | Classic Motor Rally' },
  { path: 'itinerario', component: Itinerary, title: 'Itinerario Oficial | Classic Motor Rally' },
  { path: 'inscripcion', component: Registration, title: 'Inscripción | Classic Motor Rally' },
  { path: 'guia-estilo', component: StyleGuide, title: 'Guía de Estilo | Classic Motor Rally' },
  { path: '**', redirectTo: '' } /*Redirige rutas desconocidas al inicio*/ 
];
