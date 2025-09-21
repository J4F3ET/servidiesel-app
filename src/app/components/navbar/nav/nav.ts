import { Component } from '@angular/core';
import { Logo } from '../../logo/logo';
import { ItemNav } from '../item-navbar/item-navbar';

@Component({
  selector: 'app-nav',
  imports: [Logo, ItemNav],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  items = [
    { name: 'Inicio', link: '/' },
    { name: 'Servicios', link: '/servicios' },
    { name: 'Nosotros', link: '/nosotros' },
    { name: 'Contacto', link: '/contacto' },
    { name: 'Blog', link: '/blog' },
  ];

  constructor() {}

  // ngOnInit(): void {}
}
