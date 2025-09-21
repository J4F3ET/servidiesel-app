import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-item-nav',
  imports: [],
  templateUrl: './item-nav.html',
  styleUrl: './item-nav.css'
})
export class ItemNav {
  @Input() name!: string;
  @Input() link!: string;
}
