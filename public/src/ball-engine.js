export class BallEngine extends EventTarget {
  constructor(url = 'ws://localhost:8081') {
    super();
    this.url = url;
  }

  connect() {
    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => this.#emit('ball:bridge', { connected: true });

    this.ws.onclose = () => {
      this.#emit('ball:bridge', { connected: false });
      setTimeout(() => this.connect(), 2000);
    };

    this.ws.onmessage = (e) => {
      try {
        const packet = JSON.parse(e.data);
        if (packet.type === 'bridge:phone') {
          this.#emit('ball:phone', { connected: packet.connected });
          return;
        }
        this.#emit('ball:packet', packet);
      } catch {
        // Ignore non-JSON frames
      }
    };
  }

  simulate(packet) {
    this.#emit('ball:packet', packet);
  }

  #emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail }));
  }
}
