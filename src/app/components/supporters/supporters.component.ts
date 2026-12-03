import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { IconGdgComponent } from '../shared/icons/icon-gdg/icon-gdg.component';
import { IconPsfComponent } from '../shared/icons/icon-psf/icon-psf.component';
import { IconPyconItaliaComponent } from '../shared/icons/icon-pycon-italia/icon-pycon-italia.component';
import { IconPythonItaliaComponent } from '../shared/icons/icon-python-italia/icon-python-italia.component';
import { PARTNERS } from './partners';
import { SupporterCardComponent } from './supporter-card/supporter-card.component';

@Component({
  selector: 'app-supporters',
  imports: [
    NgOptimizedImage,
    TranslocoModule,
    IconGdgComponent,
    IconPsfComponent,
    IconPyconItaliaComponent,
    IconPythonItaliaComponent,
    SupporterCardComponent,
  ],
  templateUrl: './supporters.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupportersComponent {
  protected readonly partners = PARTNERS;
}
