import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar';
import { FeaturesComponent } from '../features/features';
import { NewsletterComponent } from '../newsletter/newsletter';
import { FooterComponent } from '../footer/footer';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NavbarComponent, FeaturesComponent, NewsletterComponent, FooterComponent],
  templateUrl: './home.html', 
  styleUrls: ['./home.scss'],
})
export class HomeComponent {
  texto = 'Clique aqui';
}
