import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { ContactButtonComponent } from '../contact/contact-button/contact-button.component';
import { IconGdgComponent } from '../shared/icons/icon-gdg/icon-gdg.component';
import { IconPsfComponent } from '../shared/icons/icon-psf/icon-psf.component';
import { IconPyconItaliaComponent } from '../shared/icons/icon-pycon-italia/icon-pycon-italia.component';
import { IconPythonItaliaComponent } from '../shared/icons/icon-python-italia/icon-python-italia.component';

@Component({
  selector: 'app-supporters',
  imports: [
    NgOptimizedImage,
    TranslocoModule,
    ContactButtonComponent,
    IconGdgComponent,
    IconPsfComponent,
    IconPyconItaliaComponent,
    IconPythonItaliaComponent,
  ],
  templateUrl: './supporters.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupportersComponent {
  protected readonly partners = [
    {
      id: 'eventitech',
      name: 'eventitech',
      url: 'https://eventitech.it/',
      logo: '/images/supporters/eventitech.svg',
    },
    {
      id: 'coderful',
      name: 'Coderful',
      url: 'https://www.coderful.io/',
      logo: '/images/supporters/coderful.png',
    },
    {
      id: 'paradigma',
      name: 'Paradigma',
      url: 'https://paradigma.me/',
      logo: '/images/supporters/paradigma.png',
    },
    {
      id: 'creationdose',
      name: 'CreationDose',
      url: 'https://creationdose.com/it/',
      logo: '/images/supporters/creationdose.png',
    },
  ] as const;
}
