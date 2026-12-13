export interface Vehicle {
  id: number;
  dorsal: string;
  brand: string;
  model: string;
  year: number;
  category: 'Sport Clásico' | 'Gran Turismo' | 'Rally Grupo B' | 'Turismo Histórico';
  power: string;
  history: string;
  image: string;
  featured: boolean;
}