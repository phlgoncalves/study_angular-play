import { Component, Input } from '@angular/core';

@Component({
	selector: 'app-card',
	standalone: false,
	templateUrl: './card.component.html',
	styleUrl: './card.component.css'
})
export class CardComponent {
	@Input() gameCover: string = '';
	@Input() gameLabel: string = '';
	@Input() gameType: string = 'XPTO | Digital PS4';
	@Input() gamePrice: string = 'R$ 199,99';
}
