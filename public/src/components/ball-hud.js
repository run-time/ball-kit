export class BallHud extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  set state(data) {
    this.#render(data);
  }

  #render(data = { title: 'Low-Orbit Blackjack', roundScore: 0, bankedScore: 0, target: 21, status: 'Ready' }) {
    this.shadowRoot.innerHTML = `
      <style>
        .hud {
          background: #181c24;
          border: 1px solid #2a303c;
          border-radius: 12px;
          padding: 1.5rem;
        }
        .header { display: flex; justify-content: space-between; align-items: baseline; }
        h2 { margin: 0; font-size: 1.25rem; }
        .target { color: #9ca3af; font-size: 0.9rem; }
        .scores {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin: 1.25rem 0;
        }
        .box {
          background: #0f1115;
          border: 1px solid #2a303c;
          border-radius: 10px;
          padding: 1rem;
          text-align: center;
        }
        .label { font-size: 0.8rem; color: #9ca3af; text-transform: uppercase; }
        .value { font-size: 2.5rem; font-weight: 700; color: #38bdf8; margin-top: 0.25rem; }
        .status { margin: 0; color: #e5e7eb; font-size: 0.95rem; }
      </style>
      <section class="hud">
        <div class="header">
          <h2>${data.title}</h2>
          <span class="target">Target: ${data.target}</span>
        </div>
        <div class="scores">
          <div class="box">
            <div class="label">Current Round</div>
            <div class="value">${data.roundScore}</div>
          </div>
          <div class="box">
            <div class="label">Banked Total</div>
            <div class="value">${data.bankedScore}</div>
          </div>
        </div>
        <p class="status">${data.status}</p>
      </section>
    `;
  }
}

customElements.define('ball-hud', BallHud);
