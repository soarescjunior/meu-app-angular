import { Component } from '@angular/core';
import { NavbarComponent } from "../componentes/navbar/navbar";

@Component({
  selector: 'app-contact',
  imports: [NavbarComponent],
  standalone: true,
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss'],
})
export class ContactComponent {}
