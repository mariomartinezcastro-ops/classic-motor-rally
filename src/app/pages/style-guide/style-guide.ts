import { Component } from '@angular/core';

interface ColorToken {
  name: string;
  variable: string;
  hex: string;
  usage: string;
}

@Component({
  selector: 'app-style-guide',
  standalone: true,
  imports: [],
  templateUrl: './style-guide.html',
  styleUrl: './style-guide.scss'
})
export class StyleGuide {
  readonly colors: ColorToken[] = [
    { name: 'British Racing Green', variable: '$color-racing-green', hex: '#0B3B24', usage: 'Color corporativo principal, cabeceras y acciones primarias' },
    { name: 'Burgundy Clásico', variable: '$color-burgundy', hex: '#6B1D2F', usage: 'Acento secundario, dorsales y etiquetas de etapa' },
    { name: 'Cuero Tostado', variable: '$color-leather', hex: '#8C5332', usage: 'Bordes distintivos, estados activos y foco accesible' },
    { name: 'Cromo Metálico', variable: '$color-chrome', hex: '#D4D7DC', usage: 'Líneas divisorias, bordes de tarjetas e inputs' },
    { name: 'Crema Papel Clásico', variable: '$color-bg-cream', hex: '#FAF8F5', usage: 'Fondo general cálido de la aplicación' },
    { name: 'Texto Carbón', variable: '$color-text-dark', hex: '#1C1E21', usage: 'Tipografía principal con alto contraste WCAG AAA' }
  ];
}