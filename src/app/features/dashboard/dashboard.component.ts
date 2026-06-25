import {
  Component,
  OnDestroy,
  OnInit,
  inject,
  signal
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { Dashboard } from '../../core/models/dashboard.model';

import { DashboardService }
  from '../../core/services/dashboard.service';

import { WebsocketService }
  from '../../core/services/websocket.service';

@Component({
  selector: 'app-dashboard',

  standalone: true,

  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule
  ],

  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent
  implements OnInit, OnDestroy {

  private dashboardService =
    inject(DashboardService);

  private websocketService =
    inject(WebsocketService);

  dashboard =
    signal<Dashboard | null>(null);

  ultimaAtualizacao =
    signal<Date>(new Date());

  ngOnInit(): void {

    this.carregarDashboard();

    this.websocketService.connect(
      (data: Dashboard) => {

        this.dashboard.set(data);

        this.ultimaAtualizacao.set(
          new Date()
        );

      }
    );
  }

  ngOnDestroy(): void {

    this.websocketService.disconnect();

  }

  private carregarDashboard(): void {

    this.dashboardService
      .getDashboard()
      .subscribe(response => {

        this.dashboard.set(response);

      });
  }

  totalFila(): number {

    const d = this.dashboard();

    if (!d) {
      return 0;
    }

    return (
      d.filaCartao +
      d.filaEmprestimo +
      d.filaOutros
    );
  }

  totalPorAssunto(): number {

    const d = this.dashboard();

    if (!d) {
      return 0;
    }

    return (
      d.ativosCartao +
      d.ativosEmprestimo +
      d.ativosOutros
    );
  }
}