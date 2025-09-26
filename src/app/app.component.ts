import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PrimeNumbersService, PrimeNumbersAnalysis } from './services/prime-numbers.service';

// Angular Material imports
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatListModule,
    MatDividerModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Analizador de Números Primos';

  // Información personal
  studentName = 'Manuel Antonio Castellanos Segura';
  studentId = '1690-21-19430';

  // Formulario
  numbersControl = new FormControl('');

  // Resultados
  analysis: PrimeNumbersAnalysis | null = null;
  hasSubmitted = false; constructor(private primeService: PrimeNumbersService) {
    console.log('AppComponent initialized');
  }

  onSubmit(event?: Event) {
    if (event) {
      event.preventDefault(); // Prevenir el comportamiento por defecto del formulario
    }
    console.log('onSubmit called');
    console.log('Form value:', this.numbersControl.value);

    const inputValue = this.numbersControl.value;
    if (inputValue && inputValue.trim() !== '') {
      const numbers = this.primeService.parseNumbersString(inputValue);
      console.log('Parsed numbers:', numbers);

      if (numbers.length > 0) {
        this.analysis = this.primeService.analyzeNumbers(numbers);
        console.log('Analysis result:', this.analysis);
        this.hasSubmitted = true;
      } else {
        console.log('No valid numbers found');
      }
    } else {
      console.log('Input is empty');
    }
  }

  // Método adicional para debugging
  onButtonClick() {
    console.log('Button clicked directly');
    this.onSubmit(); // Llamar sin evento ya que viene del click del botón
  }

  clear() {
    this.numbersControl.reset();
    this.analysis = null;
    this.hasSubmitted = false;
  }
}
