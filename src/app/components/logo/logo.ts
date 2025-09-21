import { Component, Input } from '@angular/core';

interface LogoTypes {
  [key: string]: {
    src: string;
    alt: string;
  };
}

@Component({
  selector: 'app-logo',
  imports: [],
  templateUrl: './logo.html',
  styleUrl: './logo.css'
})
export class Logo {
  @Input()type: string = 'default';

  types:LogoTypes = {
    default:{
      src: 'assets/logos/logo.png',
      alt: 'Logo de Servi Diesel FL',
    },
    nav:{
      src: 'assets/logos/logo-nav.avif',
      alt: 'Logo de Servi Diesel FL para el navbar(menu de navegación)',},
  };
}
