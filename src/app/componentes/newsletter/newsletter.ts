import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './newsletter.html',
  styleUrls: ['./newsletter.scss']
})
export class NewsletterComponent {
  email = signal('');

  enviar() {
    console.log('Email:', this.email());
    alert('Obrigado por se inscrever: ' + this.email());
    this.email.set('');
  }
}