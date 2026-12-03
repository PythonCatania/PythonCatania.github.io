import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconGdgComponent } from '../../shared/icons/icon-gdg/icon-gdg.component';
import { SupporterCardComponent } from '../supporter-card/supporter-card.component';
import { PARTNERS } from './partners';

@Component({
  selector: 'app-partner-list',
  imports: [NgOptimizedImage, IconGdgComponent, SupporterCardComponent],
  templateUrl: './partner-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PartnerListComponent {
  protected readonly partners = PARTNERS;
}
