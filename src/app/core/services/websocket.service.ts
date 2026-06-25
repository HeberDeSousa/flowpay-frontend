import { Injectable } from '@angular/core';
import { Client } from '@stomp/stompjs';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {

  private client!: Client;

  connect(
    callback: (data: any) => void
  ): void {

    this.client = new Client({

      brokerURL: 'ws://localhost:8080/ws',

      reconnectDelay: 5000,

      debug: () => {}

    });

    this.client.onConnect = () => {

      this.client.subscribe(
        '/topic/dashboard',
        message => {

          callback(
            JSON.parse(message.body)
          );

        }
      );

    };

    this.client.activate();
  }

  disconnect(): void {

    this.client?.deactivate();

  }
}