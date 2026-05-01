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
    { titulo: 'Vencido', descricao: 'Compromisso vencido' },
    { titulo: 'Em andamento', descricao: 'Compromisso em andamento' },
    { titulo: 'A vencer', descricao: 'Compromisso a vencer' }
  ];
}