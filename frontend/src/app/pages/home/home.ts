import { Component, inject } from '@angular/core';

import { Api } from '@services';
import { debounceTime, Subject } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  private api: Api = inject(Api);

  constructor() {
  }

  ping(): void {
    this.api.ping()
      .subscribe((response) => {
        console.log('response', response)
      });
  }
}
