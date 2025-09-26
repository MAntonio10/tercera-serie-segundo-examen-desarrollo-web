import { Injectable } from '@angular/core';

export interface PrimeNumbersAnalysis {
  primeNumbers: number[];
  nonPrimeNumbers: number[];
  primeCount: number;
  primeSum: number;
}

@Injectable({
  providedIn: 'root'
})
export class PrimeNumbersService {

  constructor() { }

  /**
   * Verifica si un número es primo
   */
  isPrime(num: number): boolean {
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;

    for (let i = 3; i <= Math.sqrt(num); i += 2) {
      if (num % i === 0) return false;
    }
    return true;
  }

  /**
   * Analiza una lista de números y devuelve estadísticas sobre números primos
   */
  analyzeNumbers(numbers: number[]): PrimeNumbersAnalysis {
    const primeNumbers: number[] = [];
    const nonPrimeNumbers: number[] = [];

    numbers.forEach(num => {
      if (this.isPrime(num)) {
        primeNumbers.push(num);
      } else {
        nonPrimeNumbers.push(num);
      }
    });

    const primeSum = primeNumbers.reduce((sum, num) => sum + num, 0);

    return {
      primeNumbers,
      nonPrimeNumbers,
      primeCount: primeNumbers.length,
      primeSum
    };
  }

  /**
   * Convierte una cadena de números separados por comas en un array de números
   */
  parseNumbersString(numbersString: string): number[] {
    return numbersString
      .split(',')
      .map(str => str.trim())
      .filter(str => str !== '')
      .map(str => parseInt(str, 10))
      .filter(num => !isNaN(num));
  }
}
