import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.html',
  styleUrls: ['./features.scss']
})
export class FeaturesComponent {
  features = [
    { titulo: 'Rápido', descricao: 'Performance otimizada' },
    { titulo: 'Seguro', descricao: 'Segurança em primeiro lugar' },
    { titulo: 'Fácil', descricao: 'Simples de usar e entender' }
  ];
}