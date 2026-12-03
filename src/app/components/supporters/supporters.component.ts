import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { IconPsfComponent } from '../shared/icons/icon-psf/icon-psf.component';
import { IconPyconItaliaComponent } from '../shared/icons/icon-pycon-italia/icon-pycon-italia.component';
import { IconPythonItaliaComponent } from '../shared/icons/icon-python-italia/icon-python-italia.component';
import { PartnerListComponent } from './partner-list/partner-list.component';
import { SupporterCardComponent } from './supporter-card/supporter-card.component';

@Component({
  selector: 'app-supporters',
  imports: [
    TranslocoModule,
    IconPsfComponent,
    IconPyconItaliaComponent,
    IconPythonItaliaComponent,
    PartnerListComponent,
    SupporterCardComponent,
  ],
  templateUrl: './supporters.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupportersComponent {}
