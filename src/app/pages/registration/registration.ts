import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Vehicle } from '../../data/vehicle.model';
import { VehicleService } from '../../data/vehicle.service';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registration.html',
  styleUrl: './registration.scss'
})
export class Registration {
  private readonly fb = inject(FormBuilder);
  private readonly vehicleService = inject(VehicleService);

  readonly submitted = signal(false);
  readonly formErrorMessage = signal<string>('');
  readonly imagePreview = signal<string>('');
  readonly registeredSummary = signal<{ driver: string; car: string; category: string } | null>(null);

  readonly registrationForm = this.fb.nonNullable.group({
    driverName: ['', [Validators.required, Validators.minLength(3)]],
    coDriverName: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
    carBrand: ['', Validators.required],
    carModel: ['', Validators.required],
    carYear: [1970, [Validators.required, Validators.min(1920), Validators.max(1995)]],
    category: ['Sport Clásico' as Vehicle['category'], Validators.required],
    power: ['180 CV', Validators.required],
    plate: ['', [Validators.required, Validators.minLength(5)]],
    history: ['', [Validators.required, Validators.minLength(10)]],
    acceptRules: [false, Validators.requiredTrue]
  });

  hasError(controlName: string, errorCode: string): boolean {
    const control = this.registrationForm.get(controlName);
    return !!(control && control.touched && control.hasError(errorCode));
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview.set(reader.result as string);
    };
    reader.readAsDataURL(file);
  }

  onSubmit(): void {
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      this.formErrorMessage.set('Revisa los campos marcados en rojo antes de enviar la inscripción.');
      return;
    }

    this.formErrorMessage.set('');
    const values = this.registrationForm.getRawValue();

    // 1. Primero activamos el mensaje de éxito y limpiamos el formulario
    this.registeredSummary.set({
      driver: values.driverName,
      car: `${values.carBrand} ${values.carModel} (${values.carYear})`,
      category: values.category
    });
    this.submitted.set(true);

    // 2. Guardamos el coche en el servicio (protegido contra fallos de cuota de imagen)
    try {
      this.vehicleService.addVehicle({
        brand: values.carBrand,
        model: values.carModel,
        year: Number(values.carYear),
        category: values.category,
        power: values.power,
        history: `${values.history} (Piloto: ${values.driverName})`,
        image: this.imagePreview() || 'images/porsche-911.jpg'
      });
    } catch (err) {
      console.warn('No se pudo persistir la imagen en localStorage:', err);
    }

    // 3. Reseteamos los campos y la vista previa
    this.imagePreview.set('');
    this.registrationForm.reset({
      carYear: 1970,
      category: 'Sport Clásico',
      power: '180 CV',
      acceptRules: false
    });
  }
}