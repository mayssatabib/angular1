import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'cim10', standalone: true })
export class Cim10Pipe implements PipeTransform {
  private readonly codes: Record<string, string> = {
    'J44': 'Bronchopneumopathie chronique obstructive',
    'I10': 'Hypertension artérielle essentielle',
    'E11': 'Diabète de type 2',
    'F32': 'Épisode dépressif',
    'J06': 'Infection aiguë des voies respiratoires supérieures',
    'K21': 'Reflux gastro-oesophagien',
    'M54': 'Dorsalgie',
    'N39': 'Infection urinaire',
  };

  transform(code: string): string {
    return this.codes[code] ?? code;
  }
}
