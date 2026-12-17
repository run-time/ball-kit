export class LowOrbitBlackjack {
  constructor() {
    this.target = 21;
    this.reset();
  }

  reset() {
    this.roundScore = 0;
    this.bankedScore = 0;
    this.status = 'Toss to build points. Tap to bank. Over 21 busts!';
  }

  onPacket(packet) {
    const event = packet.event ?? packet.type;

    if (event === 'toss') {
      const spins = Number(packet.spins ?? 1);
      const earned = Math.max(1, Math.round(spins * 2));
      this.roundScore += earned;

      if (this.roundScore > this.target) {
        this.roundScore = 0;
        this.status = `BUST! Went over ${this.target}. Round points lost.`;
      } else if (this.roundScore === this.target) {
        this.bankedScore += this.roundScore + 5;
        this.roundScore = 0;
        this.status = 'PERFECT 21! +5 bonus banked!';
      } else {
        this.status = `+${earned} pts (${spins} spins). Toss again or tap to bank.`;
      }
    }

    if (event === 'tap' && this.roundScore > 0) {
      this.bankedScore += this.roundScore;
      this.status = `Banked ${this.roundScore} pts! Total: ${this.bankedScore}`;
      this.roundScore = 0;
    }

    return this.getState();
  }

  getState() {
    return {
      title: 'Low-Orbit Blackjack',
      roundScore: this.roundScore,
      bankedScore: this.bankedScore,
      target: this.target,
      status: this.status,
    };
  }
}
